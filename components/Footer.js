import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, Linkedin } from "lucide-react";
import { COLORS, SITE } from "../lib/tokens";
import CurrentYear from "./CurrentYear";

const COLS = [
  {
    h: "Services",
    items: [
      { label: "Chiropractic Billing & Coding", href: "/services" },
      { label: "Denial Management", href: "/chiropractic-denial-management" },
      { label: "Florida PIP Billing", href: "/florida-pip-billing" },
      { label: "Revenue Cycle Management", href: "/rcm" },
      { label: "Insurance Verification", href: "/services" },
      { label: "Claim Submission & Follow-Up", href: "/claims" },
      { label: "Provider Credentialing", href: "/chiropractic-credentialing" },
    ],
  },
  {
    h: "Company",
    items: [
      { label: "Home", href: "/" },
      { label: "About MYRI", href: "/about" },
      { label: "Pricing", href: "/pricing" },
      { label: "Contact Us", href: "/contact" },
      { label: "Free Billing Audit", href: "/contact" },
      { label: "Free Medicare Cheat Sheet", href: "/medicare-cheat-sheet" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Use", href: "/terms-of-use" },
    ],
  },
  {
    h: "HQ & Remote Service Coverage",
    items: [
      { label: "Lake Mary, FL (HQ)", href: "/contact" },
      { label: "Central Florida", href: "/contact" },
      { label: "All nationwide", href: "/contact" },
      { label: "All 50 States", href: "/contact" },
      { label: "100% Remote Service", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer style={{ background: COLORS.navy, padding: "44px 24px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div
          className="footer-grid"
          style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 28, marginBottom: 28 }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <Image loading="lazy"
                src="/images/logo.png"
                alt="MYRI Medical Billing Logo"
                width={51}
                height={40}
                style={{ width: 51, height: 40, objectFit: "contain" }}
              />
              <div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 18, fontFamily: "Georgia, serif" }}>
                  {SITE.name}
                </div>
                <div style={{ color: "rgba(255,255,255,.7)", fontSize: 11.5 }}>{SITE.tagline}</div>
              </div>
            </div>
            {/* data-nosnippet: keeps Google from using this repeated text as a page's search description */}
            <div data-nosnippet="" style={{ color: "rgba(255,255,255,.7)", fontSize: 11.5, lineHeight: 1.7 }}>
              America&apos;s dedicated remote chiropractic billing specialists, headquartered in Lake Mary, FL. We
              deliver 100% remote billing services — reducing claim denials, maximizing reimbursements, and managing
              your entire chiropractic revenue cycle for practices across all 50 states. No office visit ever required.
            </div>
            <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 6 }}>
              <a href={SITE.phoneHref} style={{ fontSize: 11.5, color: "rgba(255,255,255,.6)", textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>
                <Phone size={13} color="rgba(255,255,255,.6)" /> {SITE.phone}
              </a>
              <a href={SITE.emailHref} style={{ fontSize: 11.5, color: "rgba(255,255,255,.6)", textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>
                <Mail size={13} color="rgba(255,255,255,.6)" /> {SITE.email}
              </a>
              <span style={{ fontSize: 11.5, color: "rgba(255,255,255,.6)", display: "flex", alignItems: "center", gap: 6 }}><MapPin size={13} color="rgba(255,255,255,.6)" /> Mailing address: {SITE.address}</span>
            </div>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-linkedin"
              style={{ marginTop: 16, display: "inline-flex", alignItems: "center", gap: 10, fontSize: 13, fontWeight: 600, color: "#fff", textDecoration: "none" }}
            >
              <span style={{ width: 32, height: 32, borderRadius: 6, background: "#0A66C2", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Linkedin size={19} color="#fff" fill="#fff" strokeWidth={1} aria-hidden="true" />
              </span>
              Follow MYRI on LinkedIn
            </a>
          </div>
          {COLS.map((col) => (
            <div key={col.h}>
              <div
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  color: "rgba(255,255,255,.7)",
                  letterSpacing: ".08em",
                  textTransform: "uppercase",
                  marginBottom: 10,
                }}
              >
                {col.h}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                {col.items.map((it) => (
                  <Link
                    key={it.label}
                    href={it.href}
                    style={{ fontSize: 11.5, color: "rgba(255,255,255,.6)", textDecoration: "none" }}
                  >
                    {it.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,.1)",
            paddingTop: 14,
            textAlign: "center",
            fontSize: 10.5,
            color: "rgba(255,255,255,.7)",
          }}
        >
          © <CurrentYear /> MY Revenue Instant Medical Billing, LLC · All rights reserved. · Mailing address: 3311 W Lake Mary Blvd, Lake Mary, FL 32746-6030
        </div>
        <div data-nosnippet="">
        <p style={{ fontSize: 9.5, color: "rgba(255,255,255,.6)", lineHeight: 1.6, marginTop: 14, textAlign: "center" }}>
          MY Revenue Instant Medical Billing, LLC — Remote Chiropractic Billing Services | Mailing address: 3311 W Lake Mary Blvd, Lake Mary, FL 32746-6030 | Phone: (321)
          414-1896 | info@myrimedicalbilling.com | Serving chiropractic practices across all 50 states via 100% remote,
          HIPAA-compliant billing. No office visit required. Remote onboarding in 5 business days. Specializing in
          CPT 98940, 98941, 98942, Medicare chiropractic billing, personal injury billing, chiropractic denial
          management, RCM, and provider credentialing. Compatible with ChiroTouch, Jane App, ECLIPSE, and Genesis
          Chiropractic.
        </p>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `.footer-linkedin:hover { text-decoration: underline !important; } @media (max-width: 760px) { .footer-grid { grid-template-columns: 1fr 1fr !important; } .footer-grid > :first-child { grid-column: 1 / -1; } }` }} />
    </footer>
  );
}
