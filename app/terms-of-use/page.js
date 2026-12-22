import Link from "next/link";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import PageHero from "../../components/PageHero";
import { COLORS, SITE } from "../../lib/tokens";

export const metadata = {
  title: "Terms of Use | MYRI Medical Billing",
  description: "The terms that apply when you use the MYRI Medical Billing website, including our free tools, guides and contact forms.",
  alternates: { canonical: "https://myrimedicalbilling.com/terms-of-use" },
};

const UPDATED = "December 22, 2026";

function H2({ children }) {
  return (
    <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(20px,2.4vw,26px)", color: COLORS.navy, margin: "36px 0 12px" }}>
      {children}
    </h2>
  );
}
const p = { fontSize: 14.5, color: COLORS.gray, lineHeight: 1.8, margin: "0 0 14px" };

export default function TermsPage() {
  return (
    <div>
      <Nav />
      <PageHero
        breadcrumb={<>Home › Terms of Use</>}
        eyebrow="MYRI Medical Billing"
        title="Terms of"
        accent="Use"
        desc="The terms that apply when you use this website, its free tools and its guides."
        img="/images/privacy-hero.jpg"
        pos="center center"
      />
      <section style={{ padding: "52px 24px 72px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <div style={{ fontSize: 13, color: COLORS.gray, borderBottom: `1px solid ${COLORS.grayLight}`, paddingBottom: 20, marginBottom: 10 }}>
            Last updated: {UPDATED}
          </div>

          <H2>1. About these terms</H2>
          <p style={p}>
            These Terms of Use apply to your use of myrimedicalbilling.com (the &quot;Site&quot;), operated by {SITE.name} LLC (&quot;MYRI,&quot; &quot;we&quot; or &quot;us&quot;). By using the Site, you agree to these terms. If you don&apos;t agree, please don&apos;t use the Site.
          </p>
          <p style={p}>
            These terms cover the website only. Billing services for clients are governed by a separate written Billing Services Agreement and Business Associate Agreement, which control if they conflict with these terms.
          </p>

          <H2>2. Information only, not professional advice</H2>
          <p style={p}>
            Our blog posts, guides, cheat sheets and other content are general information about chiropractic billing. They are not legal, tax, compliance or medical advice. Payer rules, code sets and regulations change often and vary by payer and state, so confirm the current rules with the payer, your own advisors or official sources before acting on them.
          </p>

          <H2>3. Free tools and estimates</H2>
          <p style={p}>
            Free tools on the Site, such as RevenueScan and any billing review, give estimates based on the information you provide and general industry data. They are not a guarantee of results, collections or savings. Results we describe on the Site reflect averages across our clients and will vary from practice to practice.
          </p>

          <H2>4. Using the Site</H2>
          <p style={p}>
            You agree not to misuse the Site, including by attempting to access areas you are not authorized to use, interfering with its operation, submitting false information, or using automated means to copy its content. Please don&apos;t submit protected health information (patient information) through the Site&apos;s public forms.
          </p>

          <H2>5. Our content</H2>
          <p style={p}>
            The Site&apos;s text, logo, graphics and design belong to MYRI or are used with permission. You may share links to our pages and quote short passages with credit, but you may not copy or republish the Site&apos;s content without our written permission.
          </p>

          <H2>6. Privacy</H2>
          <p style={p}>
            Our <Link href="/privacy-policy" style={{ color: COLORS.tealDark }}>Privacy Policy</Link> explains how we collect and use information submitted through the Site.
          </p>

          <H2>7. Links to other websites</H2>
          <p style={p}>
            The Site may link to websites we don&apos;t control, such as payer, government or software sites. We aren&apos;t responsible for their content or practices.
          </p>

          <H2>8. Disclaimers and limitation of liability</H2>
          <p style={p}>
            The Site is provided &quot;as is&quot; without warranties of any kind. We work to keep it accurate and available but don&apos;t promise that it will always be error-free or uninterrupted. To the fullest extent the law allows, MYRI is not liable for any indirect, incidental or consequential damages arising from your use of the Site or its content.
          </p>

          <H2>9. Governing law</H2>
          <p style={p}>
            These terms are governed by the laws of the State of Florida, without regard to its conflict-of-law rules.
          </p>

          <H2>10. Changes to these terms</H2>
          <p style={p}>
            We may update these terms from time to time. The &quot;Last updated&quot; date above shows when they last changed.
          </p>

          <H2>11. Contact us</H2>
          <p style={p}>
            Questions about these terms? Email <a href={SITE.emailHref} style={{ color: COLORS.tealDark }}>{SITE.email}</a> or call <a href={SITE.phoneHref} style={{ color: COLORS.tealDark }}>{SITE.phone}</a>. Mailing address: {SITE.address}.
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
