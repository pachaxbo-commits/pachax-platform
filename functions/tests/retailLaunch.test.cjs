const test = require('node:test');
const assert = require('node:assert/strict');
const { retailCustomization } = require('../retailCustomization.cjs');
const { startTrial, termsVersion } = require('../retailTrial.cjs');
const { payment, reconcile, entitlement } = require('../retailPolar.cjs');
const tenantId = 't_' + 'a'.repeat(36);
const businessType = 'gelateria_weight_cafe';
const tenant = { tenantId, businessType, status: 'active', ownerUid: 'owner' };
const session = { tenantId, reason: 'Solicitud del propietario', mode: 'editing', expiresAt: { toMillis: () => Date.now() + 20000 } };

test('Personalización limitada a la empresa seleccionada, sin cambiar permisos ni plantilla', () => {
  const fields = { heading: ' Ferretería ', cashierNotice: '', ticketMessage: '' };
  assert.deepEqual(retailCustomization(session, tenant, tenantId, fields), { heading: 'Ferretería' });
  assert.equal(retailCustomization(session, tenant, 'another', fields), null);
  assert.equal(retailCustomization(session, { ...tenant, tenantId: 'other' }, tenantId, fields), null);
  assert.equal(retailCustomization({ ...session, mode: 'read-only' }, tenant, tenantId, fields), null);
  assert.equal(retailCustomization(session, tenant, tenantId, { ...fields, features: {} }), null);
  assert.equal(retailCustomization(session, tenant, tenantId, { ...fields, ticketMessage: '\x1bX' }), null);
  assert.deepEqual(retailCustomization(session, tenant, tenantId, { ...fields, heading: '' }), {});
});

test('Alta verificada, checkout del propietario, evento repetido, vencimiento y aislamiento', async () => {
  Object.assign(process.env, { RETAIL_POLAR_ENV: 'sandbox', RETAIL_TRIAL_PLAN_ID: 'retail', RETAIL_TRIAL_ENABLED: 'true' });
  const records = new Map();
  const doc = path => ({ path, id: path.split('/').at(-1), collection: k => ({ doc: key => doc(path + '/' + k + '/' + key) }) });
  const get = ref => ({ exists: records.has(ref.path), data: () => records.get(ref.path) });
  const db = { doc, get, getAll: (...refs) => refs.map(get), runTransaction: fn => fn(db),
    create: (ref, value) => { assert(!records.has(ref.path)); records.set(ref.path, value); },
    update: (ref, value) => Object.assign(records.get(ref.path), value) };
  const root = doc('tenants/' + tenantId);
  const plan = { status: 'published', priceApproval: 'approved', templateId: 'retail', monthlyPriceUSD: 12, currency: 'USD',
    capabilitiesV1: { version: 1, businessType, limits: { activeUsers: 2, activeProducts: 50, activeBranches: 1 },
      features: { reports: { basic: true, detailed: false, export: false }, receipts: { digital: true },
        printing: { manual: true, kitchenAutomatic: false }, adsRequired: false } } };
  records.set('platformPlans/retail', plan);
  const owner = { uid: 'owner', email: 'test@example.test', emailVerified: true };
  await assert.rejects(startTrial(db, db, root, tenant, { ...owner, emailVerified: false }, termsVersion));
  await assert.rejects(startTrial(db, db, root, tenant, owner, 'old'));
  await startTrial(db, db, root, tenant, owner, termsVersion);
  assert(Math.abs(tenant.billingAccessUntil.toMillis() - Date.now() - 14*86400000) < 5000);
  records.set(root.path, tenant);
  records.set(root.path + '/members/owner', { uid: 'owner', tenantId, roleId: 'owner', status: 'active' });
  const api = { products: { get: () => ({ organization_id: 'org', is_recurring: true, recurring_interval: 'month', recurring_interval_count: 1 }) },
    checkouts: { create: data => ({ product_id: data.products[0], currency: 'usd', amount: 1200, url: 'https://sandbox.polar.sh/checkout/qa', expires_at: new Date(Date.now()+10000).toISOString() }) } };
  const config = { environment: 'sandbox', org: 'org', product: 'product', plan: 'retail', api };
  const request = { auth: { uid: 'owner', token: { email_verified: true } }, data: { tenantId } };
  await assert.rejects(payment(db, { ...request, auth: { uid: 'foreign' } }, config));
  await assert.rejects(payment(db, request, { ...config, environment: 'production' }));
  const result = await payment(db, request, config);
  assert.equal(result.url, 'https://sandbox.polar.sh/checkout/qa');
  api.checkouts.create = () => assert.fail('duplicate checkout');
  assert.deepEqual(await payment(db, request, config), result);
  const external = 'pachax_retail_' + tenantId;
  const state = { organization_id: 'org', external_id: external, active_subscriptions: [{ id: 'sub', product_id: 'product', status: 'active', recurring_interval: 'month', current_period_end: new Date(Date.now()+30*86400000).toISOString() }] };
  api.customers = { getStateExternal: () => state };
  await reconcile(db, config, external, 'event1');
  await reconcile(db, config, external, 'event1');
  const account = records.get('retailBillingAccounts/' + tenantId);
  assert.equal(account.revision, 1);
  assert.equal(account.subscription, 'sub');
  assert.throws(() => entitlement({ ...state, external_id: 'other' }, account, config, Date.now()));
  assert.equal(entitlement({ ...state, active_subscriptions: [] }, account, config, Date.now()+15*86400000).phase, 'expired');
});

test('El precio local nunca se cobra como dólares y un cambio de tarifa invalida la equivalencia', () => {
  const { polarAmountMinor, belowQuickMinimum } = require('../quickPricing.cjs');
  const plan = { templateId: 'retail', currency: 'BOB', monthlyPriceUSD: 220 };
  assert.equal(belowQuickMinimum({ ...plan, monthlyPriceUSD: 219 }), true);
  assert.equal(belowQuickMinimum(plan), false);
  assert.equal(polarAmountMinor(plan), null);
  assert.equal(polarAmountMinor(plan, '220', '3000'), 3000);
  assert.equal(polarAmountMinor({ ...plan, monthlyPriceUSD: 390 }, '220', '3000'), null);
});
