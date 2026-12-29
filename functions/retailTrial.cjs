const { belowQuickMinimum } = require('./quickPricing.cjs');
const { Timestamp, FieldValue } = require('firebase-admin/firestore');
const { HttpsError } = require('firebase-functions/v2/https');
const { normalizeCapabilitiesV1 } = require('./commercialCapabilities.cjs');
const { id } = require('./authorization.cjs');
const termsVersion = '2026-12-29.v1';

async function startTrial(tx, db, root, tenant, user, agreement) {
  const environment = process.env.RETAIL_POLAR_ENV;
  if (!['sandbox', 'production'].includes(environment) || process.env.RETAIL_TRIAL_ENABLED !== 'true'
    || tenant.businessType !== 'gelateria_weight_cafe' || agreement !== termsVersion || !user.emailVerified
    || !user.email || user.disabled || user.uid !== tenant.ownerUid) {
    throw new HttpsError('failed-precondition', 'Verifica tu correo, la disponibilidad del comercio y las condiciones de uso.');
  }
  const planKey = id(process.env.RETAIL_TRIAL_PLAN_ID);
  const plan = (await tx.get(db.doc('platformPlans/' + planKey))).data();
  if (plan?.templateId !== 'retail' || plan.status !== 'published' || plan.priceApproval !== 'approved'
    || belowQuickMinimum(plan) || (plan.technicalEntitlements || []).length || !(Number(plan.monthlyPriceUSD) > 0)) {
    throw new HttpsError('failed-precondition', 'No hay un plan de comercio aprobado para esta prueba.');
  }
  const until = Timestamp.fromMillis(Date.now() + 14 * 86400000);
  const capabilities = normalizeCapabilitiesV1(plan.capabilitiesV1, tenant.businessType);
  Object.assign(tenant, { billingEnforcement: true, subscriptionStatus: 'active', billingAccessUntil: until,
    planKey, commercialCapabilities: capabilities, retailBilling: { phase: 'trial', environment, trialUntil: until } });
  tx.create(root.collection('commercialUsage').doc('active'), { activeUsers: 1, activeBranches: 1, activeProducts: 0,
    updatedAt: FieldValue.serverTimestamp() });
  tx.create(db.doc('retailBillingAccounts/' + root.id), { tenantId: root.id, ownerUid: user.uid, environment,
    planKey, termsVersion, acceptedAt: FieldValue.serverTimestamp(), trialUntil: until, revision: 0 });
}
module.exports = { startTrial, termsVersion };
