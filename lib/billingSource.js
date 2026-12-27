// Only record a known public guide slug. Never copy a free-form query string.
const sources = new Set([
  "florida-chiropractic-billing",
  "chirotouch-billing-services",
  "florida-pip-billing",
  "chiropractic-denial-management",
  "outsource-chiropractic-billing",
  "jane-app-billing-services",
  "chiropractic-credentialing",
  "clinicmind-billing",
  "genesis-chiropractic-billing",
  "office-ally-billing",
  "claim-md-billing",
  "new-chiropractic-practice-billing",
  "small-practice-chiropractic-billing",
  "medicare-chiropractic-claim-denials",
  "revenuescan-costs"
]);
export function billingSource(search, fallback) {
  const source = new URLSearchParams(search).get("from");
  return sources.has(source) ? source : fallback;
}
