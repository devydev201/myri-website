import "./globals.css";
import LeadPrefill from "../components/LeadPrefill";

export const metadata = {
  title: "Chiropractic Billing Company | Remote Services | MYRI",
  description:
    "Chiropractic-only billing company in Lake Mary, FL, serving practices remotely. Claims, denials, Medicare compliance, and A/R, inside the EHR you already use.",
  metadataBase: new URL("https://myrimedicalbilling.com"),
  openGraph: {
    images: [{ url: "https://myrimedicalbilling.com/og-image.png", width: 1200, height: 630, alt: "MYRI Medical Billing: chiropractic billing, done right" }],
    title: "Chiropractic Billing Company | Remote Services | MYRI",
    description:
      "Chiropractic-only billing company in Lake Mary, FL, serving practices remotely. Claims, denials, Medicare compliance, and A/R, inside the EHR you already use.",
    url: "https://myrimedicalbilling.com",
    siteName: "MYRI Medical Billing",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://myrimedicalbilling.com/og-image.png"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://myrimedicalbilling.com/#organization",
  name: "MYRI Medical Billing",
  legalName: "MY Revenue Instant Medical Billing, LLC",
  alternateName: "MYRI",
  url: "https://myrimedicalbilling.com",
  logo: "https://myrimedicalbilling.com/images/logo.png",
  image: "https://myrimedicalbilling.com/images/logo.png",
  description:
    "Remote chiropractic medical billing specialists serving practices in all 50 states — claim submission, denial management, personal injury and PIP billing, Medicare compliance, and revenue cycle management. 100% remote, no office visit required.",
  sameAs: ["https://www.linkedin.com/company/myri-medical-billing"],
  telephone: "+1-321-414-1896",
  email: "info@myrimedicalbilling.com",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+1-321-414-1896",
    email: "info@myrimedicalbilling.com",
    contactType: "customer service",
    areaServed: "US",
    availableLanguage: ["English", "Spanish"],
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "3311 W Lake Mary Blvd",
    addressLocality: "Lake Mary",
    addressRegion: "FL",
    postalCode: "32746-6030",
    addressCountry: "US",
  },
  areaServed: {
    "@type": "Country",
    name: "United States",
  },
  founder: {
    "@type": "Person",
    "@id": "https://myrimedicalbilling.com/about#founder",
    name: "Myriangeliz Fraguada",
    jobTitle: "Founder",
    url: "https://myrimedicalbilling.com/about",
  },
  knowsAbout: [
    "Chiropractic medical billing",
    "CPT codes 98940-98942",
    "Medicare AT modifier",
    "Personal injury and PIP billing",
    "Chiropractic denial management",
    "Revenue cycle management",
    "Medicare ABN and GA, GZ, GY modifiers",
    "Chiropractic credentialing",
    "ChiroTouch, Jane App, ECLIPSE, and Genesis billing",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Merriweather:ital,wght@0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
        <LeadPrefill />
        {children}
      </body>
    </html>
  );
}
