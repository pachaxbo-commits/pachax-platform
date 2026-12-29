// Only the audited support flow may write these display fields.
const limits = { heading: 48, cashierNotice: 180, ticketMessage: 96 };
function retailCustomization(session, tenant, expectedTenantId, input, now = Date.now()) {
  if (!session?.tenantId || session.tenantId !== expectedTenantId || tenant.tenantId !== expectedTenantId
    || tenant.businessType !== 'gelateria_weight_cafe' || session.mode !== 'editing'
    || !session.reason || !(session.expiresAt?.toMillis() > now)
    || !input || typeof input !== 'object' || Array.isArray(input)
    || Object.keys(input).some(key => !Object.hasOwn(limits, key))) return null;
  const result = {};
  for (const [key, max] of Object.entries(limits)) {
    const value = input[key];
    if (typeof value !== 'string' || value.length > max || /[\p{Cc}\p{Cf}]/u.test(value)) return null;
    if (value.trim()) result[key] = value.trim();
  }
  return result;
}
module.exports = { retailCustomization };
