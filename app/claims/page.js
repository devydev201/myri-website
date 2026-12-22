"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ResponsiveContainer, LabelList } from "recharts";
import { Phone, Mail, MapPin, CheckCircle2, Lock } from "lucide-react";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import RevenueScanNudge from "../../components/RevenueScanNudge";
import PageHero from "../../components/PageHero";
import RevenueScanCallout from "../../components/RevenueScanCallout";
import StatsStrip from "../../components/StatsStrip";
import AnimateOnView from "../../components/AnimateOnView";
import { COLORS, SITE } from "../../lib/tokens";

const STATS = [
  { value: 48, suffix: "hr", label: "Average Claim Submission Time" },
  { value: 97, suffix: "%", label: "Clean Claim Rate on First Submission" },
  { value: 72, suffix: "hr", label: "Denial Appeal Response Time" },
  { value: 100, suffix: "%", label: "Claims Tracked Through Adjudication" },
];

const SUBMISSION_CHECKS = [
  "Verify patient eligibility and chiropractic coverage before claim generation",
  "Apply accurate CPT codes (98940, 98941, 98942) and ICD-10-CM diagnosis codes",
  "Conduct pre-submission audit on every claim to prevent errors and denials",
  "Submit clean claims electronically through certified clearinghouse within 24–48 hours",
  "Apply HCPCS codes and modifiers for ancillary services (therapy, decompression, laser)",
];

const FOLLOWUP_CHECKS = [
  "Monitor all claims through payer responses and remittance advice daily",
  "Identify delayed, underpaid, or denied claims within 24 hours",
  "Investigate root causes of chiropractic denials and correct them promptly",
  "Resubmit corrected claims and formal appeals within 72 hours",
  "Communicate directly with payers nationwide to resolve disputes quickly",
  "AR aging management — prioritize and recover outstanding balances systematically",
];

const BENEFITS = [
  { b: "Faster claim turnaround", d: "claims submitted within 24–48 hours, not days" },
  { b: "Reduced chiropractic claim denials", d: "our pre-submission audit catches errors before they cost you" },
  { b: "Complete transparency", d: "detailed claim tracking and clear communication every step of the way" },
  { b: "Experienced chiropractic billing specialists", d: "CPC-certified coders who know DC billing" },
  { b: "Custom reports and insights", d: "monthly analytics to continuously improve your billing performance" },
  { b: "Florida personal injury & PIP billing", d: "specialized follow-up for auto accident chiropractic claims" },
];

// Horizontal bar chart showing where claim-tracking effort is allocated
function FollowUpFocusChart() {
  const data = [
    { name: "Daily Payer Monitoring", value: 22 },
    { name: "24hr Denial Identification", value: 20 },
    { name: "Root-Cause Investigation", value: 18 },
    { name: "72hr Appeal Resubmission", value: 18 },
    { name: "Payer Dispute Resolution", value: 12 },
    { name: "AR Aging Management", value: 10 },
  ];
  const barColors = [COLORS.teal, "#2DB09F", "#3FBDAB", "#5ECFBE", "#7FD8C9", "#A8E8DF"];

  return (
    <div style={{ width: "100%", height: 280 }}>
      <ResponsiveContainer>
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 56, left: 8, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5EEEC" horizontal={false} />
          <XAxis type="number" domain={[0, 25]} tick={{ fontSize: 10, fill: COLORS.gray }} axisLine={false} tickLine={false} unit="%" />
          <YAxis type="category" dataKey="name" width={170} tick={{ fontSize: 11, fill: COLORS.navy, fontWeight: 600 }} axisLine={false} tickLine={false} />
          <Tooltip formatter={(v) => [`${v}%`, "Follow-up effort"]} contentStyle={{ borderRadius: 10, border: `1px solid ${COLORS.grayLight}`, fontSize: 12 }} />
          <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={26}>
            {data.map((_, i) => (
              <Cell key={i} fill={barColors[i]} />
            ))}
            <LabelList dataKey="value" position="right" formatter={(v) => `${v}%`} style={{ fontSize: 11, fontWeight: 700, fill: COLORS.navy }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function ClaimsPage() {
  const [claimsSubmitted, setClaimsSubmitted] = useState(false);
  const [claimsSubmitting, setClaimsSubmitting] = useState(false);

  async function handleClaimsSubmit(e) {
    e.preventDefault();
    setClaimsSubmitting(true);
    const data = new URLSearchParams(new FormData(e.target));
    try {
      await fetch("/__forms.html", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: data.toString() });
    } catch (err) {
      // Proceed to confirmation regardless — Netlify Forms may still capture the submission.
    }
    setClaimsSubmitting(false);
    setClaimsSubmitted(true);
  }
  return (
    <div>
      <Nav />
      <PageHero
        breadcrumb={<>Home › Claim Submission & Follow-Up</>}
        eyebrow="Accurate & Timely"
        title="Accurate, Timely, and Compliant"
        accent="Chiropractic Claim Submission"
        desc="At MYRI Medical Billing, we understand that efficient claim submission and proactive follow-up are the backbone of a successful chiropractic revenue cycle. Our goal is to ensure your claims are submitted accurately, tracked consistently, and paid promptly."
        img="/images/claims-hero.jpg"
        pos="center 25%"
      />
      <StatsStrip stats={STATS} />
      <div style={{ padding: "0 24px" }}>
        <RevenueScanCallout heading="How does your claim denial rate compare?">
          The industry average is 5–10%, and the target is below 5%. Our free RevenueScan audit shows your denial rate by payer, your denied balances still unpaid and your A/R over 90 days.
        </RevenueScanCallout>
      </div>

      {/* SUBMISSION PROCESS */}
      <section style={{ padding: "64px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44, alignItems: "center" }} className="two-col">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: COLORS.teal, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 10 }}>Streamlined Chiropractic Claim Submission Process</div>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(22px,2.6vw,28px)", color: COLORS.navy, margin: "0 0 16px" }}>Every Claim Submitted <em>Clean, Coded Right,</em> and On Time</h2>
            <p style={{ fontSize: 14.5, color: COLORS.gray, lineHeight: 1.82, marginBottom: 16 }}>
              Our team handles the entire chiropractic medical claim submission process, from verifying patient and
              insurance details to coding and electronically transmitting claims to all major payers nationwide. We
              use advanced billing software and clearinghouse integrations to ensure every claim is error-free,
              HIPAA-compliant, and submitted within 24–48 hours.
            </p>
            <p style={{ fontSize: 14.5, color: COLORS.gray, lineHeight: 1.82, marginBottom: 20 }}>
              By maintaining a consistently high clean claim rate, we help your chiropractic practice get paid
              faster and significantly reduce administrative workload.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 22 }}>
              {SUBMISSION_CHECKS.map((t) => (
                <div key={t} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13, color: "#3a4a48" }}>
                  <span style={{ width: 6, height: 6, background: COLORS.teal, borderRadius: "50%", flexShrink: 0, marginTop: 6 }} />
                  {t}
                </div>
              ))}
            </div>
            <Link href="/contact" style={{ background: COLORS.teal, color: "#fff", padding: "12px 22px", borderRadius: 9, fontWeight: 600, fontSize: 13.5, textDecoration: "none", display: "inline-block" }}>
              Contact Us
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="img-anim-wrap" style={{ borderRadius: 18, overflow: "hidden", boxShadow: "0 16px 40px rgba(13,51,73,.18)" }}>
            <img src="/images/stock/pexels-5327921-w800.jpg" alt="Chiropractic claim submission process Florida MYRI Medical Billing" className="img-anim" style={{ width: "100%", objectFit: "cover", display: "block" }} />
          </motion.div>
        </div>
        <style dangerouslySetInnerHTML={{ __html: `@media (max-width: 860px) { .two-col { grid-template-columns: 1fr !important; } }` }} />
      </section>

      {/* FOLLOW-UP SECTION */}
      <section style={{ padding: "64px 24px", background: "#F8FAFA" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44, alignItems: "center" }} className="two-col-rev">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="img-anim-wrap order-2-mobile" style={{ borderRadius: 18, overflow: "hidden", boxShadow: "0 16px 40px rgba(13,51,73,.18)" }}>
            <img src="/images/stock/pexels-7108757-w800.jpg" alt="Proactive chiropractic claim follow-up denial management Florida" className="img-anim" style={{ width: "100%", objectFit: "cover", display: "block" }} />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: COLORS.teal, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 10 }}>Proactive Chiropractic Claim Follow-Up & Denial Management</div>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(22px,2.6vw,28px)", color: COLORS.navy, margin: "0 0 16px" }}>We Don&apos;t Stop Until <em>Every Claim Is Paid</em></h2>
            <p style={{ fontSize: 14.5, color: COLORS.gray, lineHeight: 1.82, marginBottom: 16 }}>
              Once chiropractic claims are submitted, our work doesn&apos;t stop there. We provide ongoing, proactive
              follow-up to ensure every claim is processed, paid, or formally appealed when necessary. Our team
              monitors payer responses daily and takes immediate action on any claim that is delayed, underpaid, or
              denied.
            </p>
            <p style={{ fontSize: 14.5, color: COLORS.gray, lineHeight: 1.82, marginBottom: 20 }}>
              This proactive approach minimizes lost revenue and ensures your chiropractic practice maintains a
              steady, predictable cash flow — month after month.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 22 }}>
              {FOLLOWUP_CHECKS.map((t) => (
                <div key={t} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13, color: "#3a4a48" }}>
                  <span style={{ width: 6, height: 6, background: COLORS.teal, borderRadius: "50%", flexShrink: 0, marginTop: 6 }} />
                  {t}
                </div>
              ))}
            </div>
            <Link href="/services" style={{ background: COLORS.teal, color: "#fff", padding: "12px 22px", borderRadius: 9, fontWeight: 600, fontSize: 13.5, textDecoration: "none", display: "inline-block" }}>
              View All Services
            </Link>
          </motion.div>
        </div>
        <style dangerouslySetInnerHTML={{ __html: `@media (max-width: 860px) { .two-col-rev { grid-template-columns: 1fr !important; } .order-2-mobile { order: -1; } }` }} />
      </section>

      {/* FOLLOW-UP FOCUS CHART */}
      <section style={{ padding: "64px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            style={{ background: "#fff", border: `1px solid ${COLORS.grayLight}`, borderRadius: 18, padding: 28, boxShadow: "0 8px 28px rgba(13,51,73,.08)" }}>
            <div style={{ textAlign: "center", marginBottom: 8 }}>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: COLORS.teal, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 6 }}>Where Our Follow-Up Effort Goes</div>
              <h3 style={{ fontFamily: "Georgia, serif", fontSize: 20, color: COLORS.navy, margin: 0 }}>The 6 Pillars of Our Daily Claim Monitoring</h3>
            </div>
            <AnimateOnView height={280}><FollowUpFocusChart /></AnimateOnView>
          </motion.div>
        </div>
      </section>

      {/* BENEFITS */}
      <section style={{ padding: "0 24px 64px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44, alignItems: "center" }} className="two-col-3">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: COLORS.teal, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 10 }}>Benefits of Partnering with MYRI Medical Billing</div>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(22px,2.6vw,28px)", color: COLORS.navy, margin: "0 0 16px" }}>Let Us Handle Your Claims — <em>You Focus on Care</em></h2>
            <p style={{ fontSize: 14.5, color: COLORS.gray, lineHeight: 1.82, marginBottom: 20 }}>
              When you partner with MYRI Medical Billing for chiropractic claim submission and follow-up, you gain a
              dedicated RCM team that ensures your claims are handled with precision, professionalism, and
              persistence.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 22 }}>
              {BENEFITS.map((item) => (
                <div key={item.b} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13, color: "#3a4a48" }}>
                  <span style={{ width: 6, height: 6, background: COLORS.teal, borderRadius: "50%", flexShrink: 0, marginTop: 6 }} />
                  <span><strong>{item.b}</strong> — {item.d}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/contact" style={{ background: COLORS.teal, color: "#fff", padding: "12px 22px", borderRadius: 9, fontWeight: 600, fontSize: 13.5, textDecoration: "none" }}>Get Started Today</Link>
              <Link href="/pricing" style={{ border: `1.5px solid ${COLORS.teal}`, color: COLORS.teal, padding: "11px 20px", borderRadius: 9, fontWeight: 600, fontSize: 13.5, textDecoration: "none" }}>View Pricing</Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="img-anim-wrap" style={{ borderRadius: 18, overflow: "hidden", boxShadow: "0 16px 40px rgba(13,51,73,.18)" }}>
            <img src="/images/stock/pexels-669623-w800.jpg" alt="Benefits of chiropractic claim billing with MYRI Medical Billing Florida" className="img-anim" style={{ width: "100%", objectFit: "cover", display: "block" }} />
          </motion.div>
        </div>
        <style dangerouslySetInnerHTML={{ __html: `@media (max-width: 860px) { .two-col-3 { grid-template-columns: 1fr !important; } }` }} />
      </section>

      {/* CONTACT CTA + FORM */}
      <section style={{ padding: "0 24px 72px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }} className="cta-grid">
          <div>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: COLORS.teal, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 10 }}>Ready to Get Your Claims Paid Faster?</div>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(20px,2.4vw,26px)", color: COLORS.navy, margin: "0 0 14px" }}>Contact MYRI Medical Billing — <em>Free Consultation</em></h2>
            <p style={{ fontSize: 13.5, color: COLORS.gray, lineHeight: 1.7, marginBottom: 20 }}>
              Contact us today to learn how our chiropractic Claim Submission and Follow-Up services can streamline
              your revenue cycle. We serve chiropractic offices across all 50 states — 100% remotely from our Lake
              Mary, FL headquarters.
            </p>
            <div style={{ padding: 22, background: "#fff", borderRadius: 14, border: `1.5px solid ${COLORS.grayLight}`, marginBottom: 20 }}>
              <div style={{ fontWeight: 700, color: COLORS.navy, marginBottom: 12, fontSize: 14.5 }}>Get in Touch</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <a href={SITE.phoneHref} style={{ display: "flex", alignItems: "center", gap: 8, color: COLORS.teal, fontWeight: 600, textDecoration: "none", fontSize: 15 }}>
                  <Phone size={15} /> {SITE.phone}
                </a>
                <a href={SITE.emailHref} style={{ display: "flex", alignItems: "center", gap: 8, color: COLORS.teal, fontWeight: 600, textDecoration: "none", fontSize: 13.5 }}>
                  <Mail size={14} /> {SITE.email}
                </a>
                <span style={{ display: "flex", alignItems: "center", gap: 8, color: COLORS.gray, fontSize: 13.5 }}>
                  <MapPin size={14} /> Mailing address: {SITE.address}
                </span>
              </div>
            </div>
            <Link href="/contact" style={{ background: COLORS.teal, color: "#fff", padding: "12px 22px", borderRadius: 9, fontWeight: 600, fontSize: 13.5, textDecoration: "none", display: "inline-block" }}>
              Schedule a Free Consultation
            </Link>
          </div>

          <div style={{ background: "#fff", borderRadius: 16, padding: 28, boxShadow: "0 8px 28px rgba(13,51,73,.1)" }}>
            {claimsSubmitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: "center", padding: "40px 10px" }}>
                <CheckCircle2 size={40} color={COLORS.teal} style={{ marginBottom: 14 }} />
                <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.navy, marginBottom: 8 }}>Audit Request Received!</div>
                <div style={{ fontSize: 13, color: COLORS.gray }}>A chiropractic billing specialist will contact you within 24 hours.</div>
                <RevenueScanNudge />
              </motion.div>
            ) : (
              <form name="claims-form-1" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleClaimsSubmit}>
                <input type="hidden" name="form-name" value="claims-form-1" />
                <input type="hidden" name="bot-field" style={{ display: "none" }} />
                <h3 style={{ fontFamily: "Georgia, serif", fontSize: 18, color: COLORS.navy, marginBottom: 6 }}>Request a Free Claim Audit</h3>
                <p style={{ fontSize: 12.5, color: COLORS.gray, marginBottom: 18 }}>Tell us about your practice and we&apos;ll show you how to get claims paid faster.</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }} className="form-row">
                  <div><label style={labelStyle}>First Name *</label><input aria-label="First Name" name="first_name" required style={inputStyle} placeholder="Mark" /></div>
                  <div><label style={labelStyle}>Last Name *</label><input aria-label="Last Name" name="last_name" required style={inputStyle} placeholder="Smith" /></div>
                </div>
                <div style={{ marginBottom: 12 }}><label style={labelStyle}>Practice Name *</label><input aria-label="Practice Name" name="practice_name" required style={inputStyle} placeholder="Your Chiropractic Office" /></div>
                <div style={{ marginBottom: 12 }}><label style={labelStyle}>Phone Number *</label><input aria-label="Phone Number" name="phone" type="tel" required style={inputStyle} placeholder="(321) 414-1896" /></div>
                <div style={{ marginBottom: 12 }}><label style={labelStyle}>Email Address *</label><input aria-label="Email Address" name="email" type="email" required style={inputStyle} placeholder="doctor@yourpractice.com" /></div>
                <div style={{ marginBottom: 18 }}>
                  <label style={labelStyle}>Biggest Billing Challenge</label>
                  <select aria-label="Biggest Billing Challenge" name="billing_challenge" style={inputStyle} defaultValue="">
                    <option value="">Select your main challenge...</option>
                    <option>Too many claim denials</option>
                    <option>Slow payment from payers</option>
                    <option>Personal injury / PIP claims</option>
                    <option>Medicare chiropractic billing</option>
                    <option>Staff overwhelmed with billing</option>
                    <option>Just exploring options</option>
                  </select>
                </div>
                <button type="submit" disabled={claimsSubmitting} style={{ width: "100%", background: COLORS.teal, color: "#fff", border: "none", padding: 13, borderRadius: 9, fontWeight: 600, fontSize: 14, cursor: claimsSubmitting ? "default" : "pointer", opacity: claimsSubmitting ? 0.7 : 1 }}>
                  {claimsSubmitting ? "Sending..." : "Get My Free Claim Audit →"}
                </button>
                <p style={{ fontSize: 10.5, color: COLORS.gray, textAlign: "center", marginTop: 10, display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}><Lock size={11} color={COLORS.gray} /> HIPAA-compliant · No obligation · Response within 24 hours</p>
                <p style={{ fontSize: 10.5, color: COLORS.gray, textAlign: "center", margin: "6px 0 0", lineHeight: 1.5 }}>We use your information only to respond to your request and never sell it. See our <Link href="/privacy-policy" style={{ color: COLORS.teal, textDecoration: "underline" }}>Privacy Policy</Link>.</p>
              </form>
            )}
          </div>
        </div>
        <style dangerouslySetInnerHTML={{ __html: `@media (max-width: 860px) { .cta-grid { grid-template-columns: 1fr !important; } .form-row { grid-template-columns: 1fr !important; } }
          @keyframes imgPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.08); } }
          .img-anim { animation: imgPulse 5s ease-in-out infinite; }
          .img-anim-wrap { position: relative; overflow: hidden; }
          .img-anim-wrap::after { content:''; position:absolute; inset:0; background:linear-gradient(120deg,transparent 25%,rgba(42,157,143,.16) 50%,transparent 75%); transform:translateX(-100%); transition:transform 0.7s ease; pointer-events:none; }
          .img-anim-wrap:hover::after { transform:translateX(100%); }
        ` }} />
      </section>

      <Footer />
    </div>
  );
}

const labelStyle = { fontSize: 11.5, fontWeight: 600, color: "#334443", display: "block", marginBottom: 4 };
const inputStyle = { width: "100%", padding: "9px 11px", border: `1px solid ${COLORS.grayLight}`, borderRadius: 8, fontSize: 13, boxSizing: "border-box", outline: "none" };
