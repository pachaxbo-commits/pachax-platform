const { polarAmountMinor } = require('./quickPricing.cjs');
const { randomUUID, createHash } = require('node:crypto');
const { Timestamp, getFirestore } = require('firebase-admin/firestore');
const { onCall, onRequest, HttpsError } = require('firebase-functions/v2/https');
const { PACHAX_FUNCTIONS_REGION: region } = require('./regions.cjs');
const { authenticated, id } = require('./authorization.cjs');
const { termsVersion } = require('./retailTrial.cjs');
const { createPolar, webhooks } = require('@polar-sh/sdk/2026-10');

const options = { region, invoker: 'public', maxInstances: 3 };
function settings() {
  const { RETAIL_POLAR_ENV: environment, POLAR_RETAIL_PRODUCT_ID: product, POLAR_ORGANIZATION_ID: org,
    POLAR_ACCESS_TOKEN: accessToken, RETAIL_TRIAL_PLAN_ID: plan } = process.env;
  if (!['sandbox', 'production'].includes(environment) || !product || !org || !accessToken || !plan
    || (environment === 'production' && process.env.RETAIL_LIVE_PAYMENTS !== 'enabled')) {
    throw new HttpsError('failed-precondition', 'Los pagos en línea aún no están habilitados.');
  }
  return { environment, product, org, plan, api: createPolar({ environment, accessToken }) };
}
function linked(account, tenant, config) {
  return !!account && !!tenant && account.environment === config.environment && tenant.retailBilling?.environment === config.environment
    && account.tenantId === tenant.tenantId && account.ownerUid === tenant.ownerUid && tenant.businessType === 'gelateria_weight_cafe'
    && tenant.planKey === account.planKey && account.planKey === config.plan && tenant.billingEnforcement === true
    && tenant.status === 'active' && account.termsVersion === termsVersion;
}
const external = tenantId => 'pachax_retail_' + tenantId;
function returnUrl(environment) {
  if (environment === 'production') return 'https://platform.pachax.net/platform';
  const url = new URL(process.env.RETAIL_RETURN_URL || 'http://localhost:5190/platform');
  if (url.protocol !== 'https:' && url.hostname !== 'localhost') throw new Error('Invalid sandbox return URL');
  return url.href;
}
function checkoutValid(session, config, amount) {
  return session.product_id === config.product && session.amount === amount && session.currency === 'usd'
    && Date.parse(session.expires_at) > Date.now() && /^https:\/\/(?:sandbox\.)?polar\.sh\//.test(session.url);
}
async function payment(db, request, config) {
  const uid = authenticated(request);
  const tenantId = id(request.data.tenantId);
  const accountRef = db.doc('retailBillingAccounts/' + tenantId);
  const root = db.doc('tenants/' + tenantId);
  const nonce = randomUUID();
  const intent = await db.runTransaction(async tx => {
    const [a, t, m, p, operator] = await tx.getAll(accountRef, root, root.collection('members').doc(uid), db.doc('platformPlans/' + id(config.plan)), db.doc('platformOperators/' + uid));
    const account = a.data(), tenant = t.data(), member = m.data(), plan = p.data();
    if (operator.data()?.active || !linked(account, tenant, config) || account.ownerUid !== uid || member?.uid !== uid
      || member.tenantId !== tenantId || member.status !== 'active' || member.roleId !== 'owner'
      || !request.auth.token.email_verified) throw new HttpsError('permission-denied', 'Solo el propietario verificado puede gestionar el pago.');
    if (tenant.retailBilling.phase === 'paid') return { portal: true };
    const amount = plan && polarAmountMinor(plan, process.env.POLAR_RETAIL_APPROVED_BOB, process.env.POLAR_RETAIL_USD_MINOR);
    if (plan?.templateId !== 'retail' || plan.status !== 'published' || plan.priceApproval !== 'approved'
      || !Number.isSafeInteger(amount) || amount < 1) throw new HttpsError('failed-precondition', 'Plan no disponible.');
    if (account.checkout && checkoutValid(account.checkout, config, amount)) return { url: account.checkout.url };
    if (account.lockUntil > Date.now()) throw new HttpsError('aborted', 'Ya hay un pago en preparación.');
    tx.update(accountRef, { nonce, lockUntil: Date.now() + 60000 });
    return { amount };
  });
  const customer = external(tenantId);
  const back = returnUrl(config.environment);
  if (intent.portal) {
    const session = await config.api.customerSessions.create({ external_customer_id: customer, return_url: back });
    return { url: session.customer_portal_url };
  }
  if (intent.url) return intent;
  const product = await config.api.products.get(config.product);
  if (product.organization_id !== config.org || product.is_archived || !product.is_recurring
    || product.recurring_interval !== 'month' || product.recurring_interval_count !== 1) {
    throw new HttpsError('failed-precondition', 'El producto mensual no coincide con la configuración.');
  }
  const session = await config.api.checkouts.create({ products: [config.product], external_customer_id: customer,
    customer_email: request.auth.token.email, allow_trial: false, allow_discount_codes: false,
    currency: 'usd', success_url: back, return_url: back });
  if (!checkoutValid(session, config, intent.amount)) throw new HttpsError('failed-precondition', 'Revisa el producto y el precio mensual.');
  await db.runTransaction(async tx => {
    const account = (await tx.get(accountRef)).data();
    if (account?.nonce !== nonce) throw new HttpsError('aborted', 'Vuelve a consultar tu suscripción.');
    const { url, expires_at, amount, currency, product_id } = session;
    tx.update(accountRef, { checkout: { url, expires_at, amount, currency, product_id }, lockUntil: 0 });
  });
  return { url: session.url };
}

// Re-read current state, even for a delayed or redelivered event.
function entitlement(state, account, config, now) {
  if (state.external_id !== external(account.tenantId) || state.organization_id !== config.org
    || !Array.isArray(state.active_subscriptions)) throw new Error('Invalid Polar customer binding');
  const active = state.active_subscriptions.filter(s => s.product_id === config.product && s.status === 'active'
    && s.recurring_interval === 'month' && Date.parse(s.current_period_end) > now);
  if (active.length > 1) throw new Error('Multiple retail subscriptions');
  if (active.length) return { phase: 'paid', until: Date.parse(active[0].current_period_end), subscription: active[0].id };
  const until = account.trialUntil.toMillis();
  return { phase: now < until ? 'trial' : 'expired', until, subscription: null };
}
async function reconcile(db, config, customer, eventId) {
  if (!/^pachax_retail_t_[a-f0-9]{36}$/.test(customer) || !eventId) return;
  const tenantId = customer.slice('pachax_retail_'.length);
  const accountRef = db.doc('retailBillingAccounts/' + tenantId);
  const ref = db.doc('tenants/' + tenantId);
  const receipt = accountRef.collection('events').doc(createHash('sha256').update(eventId).digest('hex'));
  const [a, seen] = await db.getAll(accountRef, receipt);
  if (!a.exists || seen.exists || a.data().environment !== config.environment) return;
  const state = await config.api.customers.getStateExternal(customer);
  await db.runTransaction(async tx => {
    const [current, tenant, processed] = await tx.getAll(accountRef, ref, receipt);
    if (processed.exists) return;
    const account = current.data();
    if (!linked(account, tenant.data(), config) || account.revision !== a.data().revision) throw new Error('Reconciliation conflict');
    const result = entitlement(state, account, config, Date.now());
    tx.update(ref, { 'retailBilling.phase': result.phase, billingAccessUntil: Timestamp.fromMillis(result.until),
      subscriptionStatus: result.phase === 'expired' ? 'suspended' : 'active' });
    tx.update(accountRef, { revision: account.revision + 1, subscription: result.subscription,
      ...(result.phase === 'paid' ? { checkout: null, nonce: null, lockUntil: 0 } : {}) });
    tx.create(receipt, { phase: result.phase, processedAt: Timestamp.now() });
  });
}
const retailPayment = onCall({ ...options, secrets: ['POLAR_ACCESS_TOKEN'] }, req => {
  authenticated(req);
  return payment(getFirestore(), req, settings());
});
const retailPolarWebhook = onRequest({ ...options, secrets: ['POLAR_ACCESS_TOKEN', 'POLAR_WEBHOOK_SECRET'] }, async (req, res) => {
  if (req.method !== 'POST') return res.sendStatus(405);
  const secret = process.env.POLAR_WEBHOOK_SECRET;
  if (!secret) return res.sendStatus(503);
  let event;
  try {
    event = await webhooks.validateEvent(req.rawBody, req.headers, secret);
  } catch { return res.sendStatus(400); }
  if (event.type !== 'customer.state_changed') return res.sendStatus(204);
  try {
    const config = settings();
    if (event.data.organization_id === config.org) await reconcile(getFirestore(), config, event.data.external_id, req.get('webhook-id'));
    return res.sendStatus(204);
  } catch { return res.sendStatus(503); }
});
module.exports = { retailPayment, retailPolarWebhook, entitlement, linked, payment, reconcile };
