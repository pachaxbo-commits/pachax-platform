function belowQuickMinimum(plan) {
  return ['retail', 'hamburger'].includes(plan.templateId) && plan.planKind !== 'free'
    && plan.currency === 'BOB' && !(Number(plan.monthlyPriceUSD) >= 220);
}

// The historical field monthlyPriceUSD holds the amount in plan.currency.
function polarAmountMinor(plan, approvedBob, usdMinor) {
  if (belowQuickMinimum(plan)) return null;
  const monthly = Number(plan.monthlyPriceUSD);
  if (!Number.isFinite(monthly) || monthly <= 0) return null;
  if (plan.currency === 'USD') return Math.round(monthly * 100);
  if (plan.currency !== 'BOB' || monthly !== Number(approvedBob) || !Number.isSafeInteger(Number(usdMinor))
      || Number(usdMinor) < 1) return null;
  return Number(usdMinor);
}
module.exports = { belowQuickMinimum, polarAmountMinor };
