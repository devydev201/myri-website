export const metadata = {
  title: "Chiropractic Billing Costs | 4–6% or Per Claim | MYRI",
  description:
    "Chiropractic billing pricing: 4–6% of collections, a flat fee per claim, or a custom bundled plan. Setup fees vary by practice size and billing requirements.",
  alternates: {
    canonical: "https://myrimedicalbilling.com/pricing",
  },
  openGraph: {
    images: [{ url: "https://myrimedicalbilling.com/og-image.png", width: 1200, height: 630, alt: "MYRI Medical Billing: chiropractic billing, done right" }],
    title: "Chiropractic Billing Pricing | MYRI Medical Billing",
    description:
      "Percentage-based, per-claim, or comprehensive bundled pricing — transparent, no long-term contracts, all 50 states.",
    url: "https://myrimedicalbilling.com/pricing",
    siteName: "MYRI Medical Billing",
    type: "website",
  },
};

export default function PricingLayout({ children }) {
  return children;
}
