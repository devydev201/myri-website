"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { ClipboardList, RefreshCw, Briefcase, Car, Building2, FileSignature, Search, Lock, CheckCircle2, ChevronDown, Globe, Smartphone, BarChart2, Ban, Hash, XCircle, MapPin } from "lucide-react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import RevenueScanNudge from "../components/RevenueScanNudge";
import StatsStrip from "../components/StatsStrip";
import { PromoBand } from "../components/CheatSheetPromo";
import AnimateOnView from "../components/AnimateOnView";
import { COLORS } from "../lib/tokens";

const HOME_STATS = [
  { value: 97, suffix: "%", label: "First-Pass Claim Approval Rate" },
  { value: 30, suffix: "%", label: "Average Reduction in Claim Denials" },
  { value: 48, suffix: "hr", label: "Average Claim Submission Time" },
  { value: 24, suffix: "/7", label: "Client Support Available" },
];

// Denial-rate trend illustrating the site's stated 28% average reduction
function DenialChart() {
  const data = [
    { month: "Month 1", before: 18, after: 18 },
    { month: "Month 2", before: 18, after: 16.5 },
    { month: "Month 3", before: 18, after: 15.3 },
    { month: "Month 4", before: 18, after: 14.3 },
    { month: "Month 5", before: 18, after: 13.5 },
    { month: "Month 6", before: 18, after: 13 }, // 18 * (1 - 0.28) ≈ 13, the stated 28% reduction
  ];
  return (
    <div style={{ width: "100%", height: 240 }}>
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 10, right: 10, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5EEEC" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 10, fill: COLORS.gray }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: COLORS.gray }} axisLine={false} tickLine={false} unit="%" />
          <Tooltip contentStyle={{ borderRadius: 10, border: `1px solid ${COLORS.grayLight}`, fontSize: 12 }} />
          <Line type="monotone" dataKey="before" name="Industry Avg. Denial Rate" stroke="#D9E4E3" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="after" name="With MYRI" stroke={COLORS.teal} strokeWidth={2.5} dot={{ r: 3.5, fill: COLORS.teal }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

// Mobile-only: renders "Solo DC\n(~80/mo)" as two stacked lines so the labels
// don't collide on narrow screens. Desktop keeps the default single-line tick.
function TwoLineTick({ x, y, payload }) {
  const lines = String(payload.value).split("\n");
  return (
    <g transform={`translate(${x},${y})`}>
      {lines.map((line, i) => (
        <text
          key={i}
          x={0}
          y={0}
          dy={12 + i * 11}
          textAnchor="middle"
          fill={COLORS.gray}
          fontSize={9}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

function PricingChart() {
  const volumes = [
    { label: "Solo DC\n(~80/mo)", inhouse: 2400, myri: 1100 },
    { label: "Small Practice\n(~250/mo)", inhouse: 5200, myri: 2600 },
    { label: "Multi-Provider\n(~600/mo)", inhouse: 11800, myri: 5400 },
  ];
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 860);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return (
    <div style={{ background: "#fff", border: `1px solid ${COLORS.grayLight}`, borderRadius: 16, padding: "28px 24px 20px" }}>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontSize: 13.5, fontWeight: 700, color: COLORS.navy, marginBottom: 2 }}>Estimated Monthly Cost</div>
        <div style={{ fontSize: 11.5, color: COLORS.gray }}>In-house staff cost vs. MYRI by practice size</div>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={volumes} barGap={6}>
          <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F2" vertical={false} />
          <XAxis dataKey="label" tick={isMobile ? <TwoLineTick /> : { fontSize: 10, fill: COLORS.gray }} axisLine={{ stroke: COLORS.grayLight }} tickLine={false} interval={0} />
          <YAxis tick={{ fontSize: 11, fill: COLORS.gray }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} width={40} />
          <Tooltip formatter={(v) => `$${v.toLocaleString()}`} contentStyle={{ borderRadius: 10, border: `1px solid ${COLORS.grayLight}`, fontSize: 12 }} />
          <Bar dataKey="inhouse" name="Typical In-House Cost" fill="#D9E4E3" radius={[6, 6, 0, 0]} />
          <Bar dataKey="myri" name="MYRI Estimated Cost" fill={COLORS.teal} radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <p style={{ fontSize: 10.5, color: COLORS.gray, textAlign: "center", marginTop: 12, marginBottom: 0 }}>
        Estimates for illustration. Your actual quote depends on services needed — request a free audit for exact pricing.
      </p>
    </div>
  );
}

const SERVICES = [
  { Icon: ClipboardList, title: "Chiropractic Billing & Coding", desc: "Expert coding across CPT 98940–98942. Every claim pre-audited for a 97%+ first-pass approval rate." },
  { Icon: RefreshCw, title: "Denial Management & Appeals", desc: "Appeals submitted within 72 hours. 28% average denial reduction." },
  { Icon: Briefcase, title: "Revenue Cycle Management", desc: "End-to-end RCM from patient registration through final payment collection." },
  { Icon: Car, title: "Personal Injury & PIP Billing", desc: "MedPay, PIP, and attorney lien coordination across all state laws." },
  { Icon: Building2, title: "Medicare Chiropractic Billing", desc: "ABN requirements, maintenance care documentation, and audit-ready compliance." },
  { Icon: FileSignature, title: "Provider Credentialing", desc: "Payer enrollment and re-credentialing handled start to finish." },
];

const HOME_FAQS = [
  { q: "Do you provide chiropractic billing services outside of Florida?", a: "Yes. MYRI Medical Billing serves chiropractic practices across all 50 states — 100% remotely. We are headquartered in Lake Mary, Florida but our billing specialists work with DC practices nationwide." },
  { q: "What chiropractic billing services does MYRI offer?", a: "MYRI Medical Billing offers nationwide chiropractic billing including CPT coding (98940-98942), insurance verification, denial management, personal injury billing, Medicare chiropractic billing, revenue cycle management, and provider credentialing — for chiropractic practices across all 50 states." },
  { q: "How does MYRI reduce chiropractic claim denials?", a: "We pre-audit every claim before submission, verify insurance eligibility upfront, apply correct chiropractic CPT codes and modifiers, and submit formal appeals within 72 hours of every denial. Most practices see 20-30% denial reduction within 90 days." },
  { q: "Do you offer a free chiropractic billing audit?", a: "Yes — free, no obligation, for practices anywhere in the USA. We review 30 days of your claims, analyze denial patterns, check CPT code accuracy, and deliver a written report within 5 business days. Fully remote process." },
  { q: "Can MYRI handle personal injury chiropractic billing in any state?", a: "Yes. We handle MedPay, PIP, at-fault liability, and attorney lien coordination across all state laws — with full documentation support and compliance with your state's specific personal injury regulations." },
  { q: "How quickly can MYRI onboard my practice?", a: "Most practices nationwide are fully onboarded and billing live within 5 business days. We handle complete remote setup — EHR integration, payer configuration for your state, and team training." },
];

function HomeFAQItem({ q, a, defaultOpen }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div style={{ borderBottom: `1px solid ${COLORS.grayLight}` }}>
      <button onClick={() => setOpen(!open)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "16px 4px", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
        <span style={{ fontSize: 13.5, fontWeight: 600, color: COLORS.navy }}>{q}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={16} color={COLORS.teal} />
        </motion.div>
      </button>
      <motion.div initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} style={{ overflow: "hidden" }}>
        <p style={{ fontSize: 12.5, color: COLORS.gray, lineHeight: 1.7, padding: "0 4px 16px" }}>{a}</p>
      </motion.div>
    </div>
  );
}

export default function HomePage() {
  const [heroSubmitted, setHeroSubmitted] = useState(false);
  const [heroSubmitting, setHeroSubmitting] = useState(false);
  const [auditSubmitted, setAuditSubmitted] = useState(false);
  const [auditSubmitting, setAuditSubmitting] = useState(false);

  async function postForm(formEl) {
    const data = new URLSearchParams(new FormData(formEl));
    try {
      await fetch("/__forms.html", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: data.toString() });
    } catch (err) {
      // Proceed regardless — Netlify Forms may still capture the submission.
    }
  }

  async function handleHeroSubmit(e) {
    e.preventDefault();
    setHeroSubmitting(true);
    await postForm(e.target);
    setHeroSubmitting(false);
    setHeroSubmitted(true);
  }

  async function handleAuditSubmit(e) {
    e.preventDefault();
    setAuditSubmitting(true);
    await postForm(e.target);
    setAuditSubmitting(false);
    setAuditSubmitted(true);
  }

  return (
    <div>
      <Nav />

      {/* HERO */}
      <section style={{ position: "relative", overflow: "hidden", minHeight: 380, display: "flex", alignItems: "center" }}>
        <div
          className="hero-bg"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url('/images/home-hero.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "right center",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg,rgba(13,51,73,.9) 0%,rgba(13,51,73,.72) 45%,rgba(42,157,143,.4) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            maxWidth: 1180,
            margin: "0 auto",
            padding: "88px 24px 76px",
            display: "grid",
            gridTemplateColumns: "1fr minmax(0,400px)",
            gap: 52,
            alignItems: "center",
            width: "100%",
          }}
          className="hero-grid"
        >
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(42,157,143,.22)",
                border: "1px solid rgba(42,157,143,.5)",
                color: COLORS.mint,
                padding: "6px 14px",
                borderRadius: 20,
                fontSize: 12,
                fontWeight: 600,
                marginBottom: 22,
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.mint, display: "inline-block" }} />
              100% Remote Chiropractic Billing — All 50 States
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "clamp(32px,4.4vw,52px)",
                color: "#fff",
                lineHeight: 1.15,
                margin: "0 0 18px",
                fontWeight: 700,
              }}
            >
              Remote Chiropractic Billing
              <br />
              for <em style={{ color: COLORS.mint, fontStyle: "italic" }}>Every Practice,<br />In Every State</em>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.6 }}
              style={{ fontSize: 15, color: "rgba(255,255,255,.78)", lineHeight: 1.7, maxWidth: 520, marginBottom: 28 }}
            >
              MYRI Medical Billing handles your entire revenue cycle — claim coding (98940–98942), insurance
              verification, denial appeals, and Medicare compliance — for chiropractic practices in all 50 states.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.6 }}
              style={{ display: "flex", gap: 12, flexWrap: "wrap" }}
            >
              <Link
                href="/contact"
                style={{ background: COLORS.teal, color: "#fff", padding: "13px 24px", borderRadius: 9, fontWeight: 600, fontSize: 14.5, textDecoration: "none" }}
              >
                Get Your Free Billing Audit →
              </Link>
              <Link
                href="/services"
                style={{ border: "1.5px solid rgba(255,255,255,.45)", color: "#fff", padding: "12px 22px", borderRadius: 9, fontWeight: 500, fontSize: 14.5, textDecoration: "none" }}
              >
                Our Services
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: "#FFFFFF", borderRadius: 18, padding: 24, boxShadow: "0 20px 60px rgba(0,0,0,.28)", position: "relative", zIndex: 5 }}
          >
            {heroSubmitted ? (
              <div style={{ textAlign: "center", padding: "30px 8px" }}>
                <CheckCircle2 size={32} color={COLORS.teal} style={{ marginBottom: 10 }} />
                <div style={{ fontSize: 14.5, fontWeight: 700, color: COLORS.navy, marginBottom: 6 }}>Request Received!</div>
                <div style={{ fontSize: 12, color: COLORS.gray }}>We&apos;ll contact you within 24 hours.</div>
                <RevenueScanNudge compact />
              </div>
            ) : (
              <form name="index-form-2" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleHeroSubmit}>
                <input type="hidden" name="form-name" value="index-form-2" />
                <input type="hidden" name="bot-field" style={{ display: "none" }} />
                <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.navy, marginBottom: 2, display: "flex", alignItems: "center", gap: 7 }}>
                  <Search size={17} color={COLORS.teal} /> Free Chiropractic Billing Audit
                </div>
                <div style={{ fontSize: 11.5, color: COLORS.gray, marginBottom: 16 }}>No cost · No obligation · Response in 24 hours</div>
                <div style={{ marginBottom: 12 }}>
                  <label style={labelStyle}>Practice Name</label>
                  <input aria-label="Practice Name" name="practice_name" style={inputStyle} placeholder="Your Chiropractic Office" />
                </div>
                <div style={{ marginBottom: 12 }}>
                  <label style={labelStyle}>Phone Number</label>
                  <input aria-label="Phone Number" name="phone" type="tel" style={inputStyle} placeholder="(321) 414-1896" />
                </div>
                <div style={{ marginBottom: 12 }}>
                  <label style={labelStyle}>Email Address</label>
                  <input aria-label="Email Address" name="email" type="email" style={inputStyle} placeholder="doctor@yourpractice.com" />
                </div>
                <div style={{ marginBottom: 12 }}>
                  <label style={labelStyle}>Current Billing Software</label>
                  <select aria-label="Current Billing Software" name="billing_software" style={inputStyle} defaultValue="">
                    <option value="">Select EHR / Software...</option>
                    <option>ChiroTouch</option><option>Jane App</option><option>ECLIPSE</option>
                    <option>Genesis Chiropractic</option><option>Billing in-house</option><option>Other</option>
                  </select>
                </div>
                <div style={{ marginBottom: 12 }}>
                  <label style={labelStyle}>Monthly Claim Volume</label>
                  <select aria-label="Monthly Claim Volume" name="claim_volume" style={inputStyle} defaultValue="">
                    <option value="">Select range...</option>
                    <option>Under 100 claims/mo</option><option>100–300 claims/mo</option>
                    <option>300–600 claims/mo</option><option>600+ claims/mo</option>
                  </select>
                </div>
                <button type="submit" disabled={heroSubmitting} style={{ width: "100%", background: COLORS.teal, color: "#fff", border: "none", padding: 13, borderRadius: 9, fontWeight: 600, fontSize: 14, cursor: heroSubmitting ? "default" : "pointer", marginTop: 6, opacity: heroSubmitting ? 0.7 : 1 }}>
                  {heroSubmitting ? "Sending..." : "Request My Free Audit →"}
                </button>
                <div style={{ fontSize: 10.5, color: COLORS.gray, textAlign: "center", marginTop: 10, display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
                  <Lock size={11} color={COLORS.gray} /> HIPAA-compliant · Info never sold
                </div>
                <p style={{ fontSize: 10.5, color: COLORS.gray, textAlign: "center", margin: "6px 0 0", lineHeight: 1.5 }}>We use your information only to respond to your request and never sell it. See our <Link href="/privacy-policy" style={{ color: COLORS.teal, textDecoration: "underline" }}>Privacy Policy</Link>.</p>
              </form>
            )}
          </motion.div>
        </div>
        <style dangerouslySetInnerHTML={{ __html: `@media (max-width: 860px) { .hero-grid { grid-template-columns: 1fr !important; } .hero-bg { background-position: center top !important; background-size: 100% auto !important; background-repeat: no-repeat !important; background-color: #0D3349 !important; } }` }} />
      </section>

      <StatsStrip stats={HOME_STATS} />

      {/* FREE CHEAT SHEET */}
      <section style={{ padding: "40px 24px 0" }}>
        <PromoBand />
      </section>

      {/* WELCOME */}
      <section style={{ padding: "64px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44, alignItems: "center" }} className="welcome-grid">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: COLORS.teal, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 10 }}>
              Welcome to MYRI Medical Billing — Lake Mary, FL (HQ) | Serving Chiropractic Practices Nationwide
            </div>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(22px,2.6vw,28px)", color: COLORS.navy, margin: "0 0 16px" }}>
              Your Remote Billing Partner — <em>Accurate, Profitable</em> Chiropractic Billing From Anywhere
            </h2>
            <p style={{ fontSize: 14.5, color: COLORS.gray, lineHeight: 1.82, marginBottom: 16 }}>
              MYRI Medical Billing is a <strong style={{ color: COLORS.navy }}>100% remote chiropractic billing company</strong> headquartered
              in Lake Mary, Florida. We focus exclusively on chiropractic practices — which means we know the CPT codes, the Medicare rules,
              the personal injury billing complexities, and the payer-specific denial patterns that cost DC offices thousands in lost revenue
              every month. And we deliver all of it remotely, from anywhere in the country.
            </p>
            <p style={{ fontSize: 14.5, color: COLORS.gray, lineHeight: 1.82, marginBottom: 22 }}>
              Every chiropractic claim we submit is pre-audited for accuracy, compliance, and completeness before it ever reaches the payer.
              You never need to visit an office or mail paperwork. Our entirely remote workflow integrates seamlessly with your EHR, giving you
              a dedicated billing team that works as if they&apos;re down the hall — no matter what state you&apos;re in.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/contact" style={{ background: COLORS.teal, color: "#fff", padding: "12px 22px", borderRadius: 9, fontWeight: 600, fontSize: 13.5, textDecoration: "none" }}>Get a Free Billing Audit</Link>
              <Link href="/about" style={{ border: `1.5px solid ${COLORS.teal}`, color: COLORS.teal, padding: "11px 20px", borderRadius: 9, fontWeight: 600, fontSize: 13.5, textDecoration: "none" }}>About Our Team</Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ position: "relative" }}>
            <div className="img-anim-wrap" style={{ borderRadius: 18, overflow: "hidden", boxShadow: "0 16px 40px rgba(13,51,73,.18)" }}>
              <img src="/images/stock/pexels-3184291-w800.jpg" alt="MYRI Medical Billing chiropractic billing team Lake Mary Florida" className="img-anim" style={{ width: "100%", display: "block" }} />
            </div>
            <div style={{ position: "absolute", bottom: -16, left: -16, background: COLORS.teal, color: "#fff", borderRadius: 14, padding: "16px 20px", boxShadow: "0 8px 24px rgba(0,0,0,.2)" }}>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 26, lineHeight: 1 }}>100%</div>
              <div style={{ fontSize: 12, marginTop: 3, opacity: 0.9 }}>HIPAA Compliant<br />Operations</div>
            </div>
          </motion.div>
        </div>
        <style dangerouslySetInnerHTML={{ __html: `@media (max-width: 860px) { .welcome-grid { grid-template-columns: 1fr !important; } }` }} />
      </section>

      {/* 100% REMOTE */}
      <section style={{ padding: "64px 24px", background: COLORS.navy }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }} className="remote-grid">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: COLORS.mint, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 10 }}>100% Remote Chiropractic Billing</div>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(22px,2.6vw,28px)", color: "#fff", margin: "0 0 16px" }}>
              We Bill Your Practice <em style={{ color: COLORS.mint, fontStyle: "italic" }}>Remotely — From Anywhere,</em> To Any State
            </h2>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,.7)", lineHeight: 1.82, marginBottom: 16 }}>
              MYRI Medical Billing is headquartered in Lake Mary, Florida — but your chiropractic practice can be anywhere in the United
              States. Our 100% remote billing model means you get a dedicated chiropractic billing specialist working on your claims every
              single day, without ever needing to meet in person, mail paperwork, or change how your office operates.
            </p>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,.7)", lineHeight: 1.82, marginBottom: 22 }}>
              We connect securely to your EHR (ChiroTouch, Jane App, ECLIPSE, Genesis), work inside your existing systems, and deliver
              results through a fully digital workflow — encrypted, HIPAA-compliant, and completely seamless from day one.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/contact" style={{ background: COLORS.teal, color: "#fff", padding: "12px 22px", borderRadius: 9, fontWeight: 600, fontSize: 13.5, textDecoration: "none" }}>Start Remote — Free Audit</Link>
              <Link href="/services" style={{ border: "1.5px solid rgba(255,255,255,.4)", color: "#fff", padding: "11px 20px", borderRadius: 9, fontWeight: 600, fontSize: 13.5, textDecoration: "none" }}>View All Services</Link>
            </div>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }} className="remote-cards">
            {[
              { Icon: Globe, t: "All 50 States Covered", d: "We bill for DC practices from Florida to California, Texas to New York — every state, every major payer." },
              { Icon: Lock, t: "Secure EHR Integration", d: "We connect directly to ChiroTouch, Jane, ECLIPSE, and Genesis via encrypted, HIPAA-compliant remote access." },
              { Icon: Smartphone, t: "No Office Visit Needed", d: "Onboard remotely in 5 business days. No paperwork to mail, no in-person meetings, no disruption to your practice." },
              { Icon: BarChart2, t: "Monthly Performance Reports", d: "Track your claims, collections, and denial trends through detailed monthly reports — clear visibility into your practice's financial health." },
            ].map((c, i) => (
              <motion.div key={c.t} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }} whileHover={{ background: "rgba(255,255,255,.1)" }}
                style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 14, padding: 22 }}>
                <div style={{ width: 44, height: 44, borderRadius: 11, background: "rgba(13,51,73,.6)", border: "1px solid rgba(127,216,201,.2)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                  <c.Icon size={22} color={COLORS.mint} strokeWidth={1.6} />
                </div>
                <div style={{ fontWeight: 700, fontSize: 14, color: "#fff", marginBottom: 6 }}>{c.t}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,.7)", lineHeight: 1.6 }}>{c.d}</div>
              </motion.div>
            ))}
          </div>
        </div>
        <style dangerouslySetInnerHTML={{ __html: `@media (max-width: 860px) { .remote-grid { grid-template-columns: 1fr !important; } } @media (max-width: 480px) { .remote-cards { grid-template-columns: 1fr !important; } }` }} />
      </section>

      {/* WHY DIFFERENT */}
      <section style={{ padding: "64px 24px", background: "#F8FAFA" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: 36 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: COLORS.teal, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 10 }}>Why Chiropractic Billing Is Different from General Medical Billing</div>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(22px,2.6vw,28px)", color: COLORS.navy, margin: 0, maxWidth: 700 }}>
              Generic Billing Companies Cost Chiropractic Offices <em>Thousands in Missed Revenue Every Month</em>
            </h2>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }} className="why-grid">
            {[
              { Icon: Ban, t: "Medicare Chiropractic Visit Limitations", d: "Medicare covers only spinal manipulation (98940–98942) and excludes maintenance care. Billing incorrectly triggers costly audits and clawbacks. MYRI keeps every Medicare claim compliant and defensible." },
              { Icon: Hash, t: "Chiropractic CPT Code & Modifier Errors", d: "98940, 98941, 98942, 97110, 97530 — chiropractic coding demands precise region counts and modifier application. One miscoded claim can cascade into a payer audit affecting dozens of future submissions." },
              { Icon: Car, t: "Personal Injury, PIP & MedPay Billing — All States", d: "Auto accident chiropractic billing involves PIP, MedPay, at-fault liability, and attorney liens — and every state has different rules. MYRI handles PI billing daily for DC offices across the country." },
              { Icon: XCircle, t: "Medical Necessity Denials", d: "Payers routinely deny chiropractic claims for lack of medical necessity. MYRI builds bulletproof appeal packages and recovers denied revenue — with a formal response submitted within 72 hours of every denial." },
            ].map((c, i) => (
              <motion.div key={c.t} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.08, duration: 0.5 }} whileHover={{ y: -4 }}
                style={{ background: "#fff", border: `1px solid ${COLORS.grayLight}`, borderRadius: 14, padding: 22 }}>
                <div style={{ width: 44, height: 44, borderRadius: 11, background: COLORS.navy, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                  <c.Icon size={22} color={COLORS.mint} strokeWidth={1.6} />
                </div>
                <div style={{ fontWeight: 700, fontSize: 13.5, color: COLORS.navy, marginBottom: 8 }}>{c.t}</div>
                <div style={{ fontSize: 12, color: COLORS.gray, lineHeight: 1.6 }}>{c.d}</div>
              </motion.div>
            ))}
          </div>
          <style dangerouslySetInnerHTML={{ __html: `@media (max-width: 900px) { .why-grid { grid-template-columns: 1fr 1fr !important; } } @media (max-width: 540px) { .why-grid { grid-template-columns: 1fr !important; } }` }} />
        </div>
      </section>

      {/* DATA SECTION */}
      <section style={{ padding: "64px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }} className="data-grid">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            style={{ background: "#fff", border: `1px solid ${COLORS.grayLight}`, borderRadius: 16, padding: 24 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: COLORS.navy, marginBottom: 2 }}>Denial Rate, Before vs. With MYRI</div>
            <div style={{ fontSize: 11.5, color: COLORS.gray, marginBottom: 8 }}>Average 28% reduction in claim denials</div>
            <AnimateOnView height={240}><DenialChart /></AnimateOnView>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
            <AnimateOnView><PricingChart /></AnimateOnView>
          </motion.div>
        </div>
        <style dangerouslySetInnerHTML={{ __html: `@media (max-width: 860px) { .data-grid { grid-template-columns: 1fr !important; } }` }} />
      </section>

      {/* SERVICES */}
      <section style={{ padding: "0 24px 72px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: 32 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: COLORS.teal, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 8 }}>Our Remote Chiropractic Billing Services — All 50 States, 100% Remote</div>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(24px,3vw,32px)", color: COLORS.navy, margin: "0 0 12px" }}>Full-Service Chiropractic Billing That <em>Maximizes Every Reimbursement</em></h2>
            <p style={{ fontSize: 14, color: COLORS.gray, lineHeight: 1.7, maxWidth: 700 }}>
              From your first patient visit to final payment posting, MYRI manages every step of your chiropractic billing process — so your
              chiropractic practice — wherever you are in the USA — collects faster with fewer denials.
            </p>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 18 }} className="services-photo-grid">
            {[
              { href: "/services", img: "/images/stock/pexels-6592561-w800.jpg", alt: "Chiropractic billing and coding specialist reviewing insurance claims Florida", name: "Chiropractic Billing & Coding (CPT 98940–98942)", desc: "Expert coding across all chiropractic CPT codes. Every claim pre-audited before submission for a 97%+ first-pass approval rate." },
              { href: "/rcm", img: "/images/stock/pexels-8297417-w800.jpg", alt: "Revenue cycle management for chiropractic practice", name: "Chiropractic Revenue Cycle Management (RCM)", desc: "End-to-end RCM — from patient eligibility through claim submission, payment posting, and AR follow-up with full analytics." },
              { href: "/claims", img: "/images/stock/pexels-8117462-w800.jpg", alt: "Chiropractic claim submission and follow-up Florida", name: "Chiropractic Claim Submission & AR Follow-Up", desc: "Electronic claims submitted within 24–48 hours. Systematic AR follow-up until every chiropractic claim is paid in full." },
            ].map((s, i) => (
              <motion.div key={s.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.08, duration: 0.5 }} whileHover={{ y: -6 }}>
                <Link href={s.href} style={{ display: "block", textDecoration: "none", background: "#fff", border: `1px solid ${COLORS.grayLight}`, borderRadius: 14, overflow: "hidden" }}>
                  <div className="img-anim-wrap" style={{ overflow: "hidden" }}>
                    <img src={s.img} alt={s.alt} className="img-anim" style={{ width: "100%", height: 180, objectFit: "cover", display: "block" }} />
                  </div>
                  <div style={{ padding: 18 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.navy, marginBottom: 6 }}>{s.name}</div>
                    <div style={{ fontSize: 12.5, color: COLORS.gray, lineHeight: 1.6, marginBottom: 10 }}>{s.desc}</div>
                    <div style={{ fontSize: 12.5, color: COLORS.teal, fontWeight: 600 }}>More info →</div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <style dangerouslySetInnerHTML={{ __html: `@media (max-width: 860px) { .services-photo-grid { grid-template-columns: 1fr !important; } }` }} />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }} className="services-grid">
            {SERVICES.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.08, duration: 0.5 }} whileHover={{ y: -6 }}>
                <Link href="/services" style={{ display: "block", textDecoration: "none", background: "#fff", border: `1px solid ${COLORS.grayLight}`, borderRadius: 14, padding: 22, height: "100%", boxSizing: "border-box" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 11, background: COLORS.navy, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                    <s.Icon size={22} color={COLORS.mint} strokeWidth={1.8} />
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: COLORS.navy, marginBottom: 6 }}>{s.title}</div>
                  <div style={{ fontSize: 12, color: COLORS.gray, lineHeight: 1.6 }}>{s.desc}</div>
                </Link>
              </motion.div>
            ))}
          </div>
          <style dangerouslySetInnerHTML={{ __html: `@media (max-width: 860px) { .services-grid { grid-template-columns: 1fr 1fr !important; } } @media (max-width: 540px) { .services-grid { grid-template-columns: 1fr !important; } }` }} />
        </div>
      </section>

      {/* ONBOARDING PROCESS */}
      <section style={{ padding: "64px 24px", background: "#F8FAFA" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 44px" }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: COLORS.teal, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 10 }}>Simple Onboarding Process</div>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(22px,2.6vw,28px)", color: COLORS.navy, margin: 0 }}>Up and Running in <em>Less Than a Week</em></h2>
          </motion.div>
          {/* Animated progress connector line */}
          <div style={{ position: "relative", marginBottom: 32 }} className="steps-connector-wrap">
            <div style={{ position: "absolute", top: 25, left: "12.5%", right: "12.5%", height: 3, background: COLORS.grayLight, borderRadius: 4 }} className="steps-connector-bg" />
            <motion.div
              style={{ position: "absolute", top: 25, left: "12.5%", height: 3, background: `linear-gradient(90deg, ${COLORS.teal}, ${COLORS.mint})`, borderRadius: 4, width: "75%" }}
              animate={{ scaleX: [0, 1, 1, 0], originX: 0 }}
              transition={{ duration: 2.8, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.6, times: [0, 0.5, 0.8, 1] }}
              className="steps-connector-anim"
            />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 18 }} className="steps-grid">
              {[
                { n: 1, t: "Free Billing Audit", d: "We review 30 days of your claims and show you exactly where revenue is leaking — zero cost, zero obligation." },
                { n: 2, t: "Custom Setup", d: "We integrate seamlessly with your EHR (ChiroTouch, Jane, ECLIPSE, Genesis) via secure remote connection, configure your state-specific payers, and map your exact workflows." },
                { n: 3, t: "We Handle Billing", d: "Every claim is reviewed, coded, and submitted. You treat patients anywhere in the USA. We handle billing remotely from Lake Mary, FL." },
                { n: 4, t: "Track Your Revenue", d: "Monthly reports give full visibility into collections, denials, and claim status." },
              ].map((s, i) => (
                <motion.div key={s.n} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.1, duration: 0.5 }} style={{ textAlign: "center" }}>
                  <div style={{ width: 50, height: 50, borderRadius: "50%", background: COLORS.teal, color: "#fff", fontFamily: "Georgia, serif", fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", position: "relative", zIndex: 1 }}>{s.n}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.navy, marginBottom: 8 }}>{s.t}</div>
                  <div style={{ fontSize: 12.5, color: COLORS.gray, lineHeight: 1.6 }}>{s.d}</div>
                </motion.div>
              ))}
            </div>
          </div>
          <style dangerouslySetInnerHTML={{ __html: `
            @media (max-width: 860px) { .steps-grid { grid-template-columns: 1fr 1fr !important; } .steps-connector-wrap .steps-connector-bg, .steps-connector-wrap .steps-connector-anim { display: none; } }
            @media (max-width: 540px) { .steps-grid { grid-template-columns: 1fr !important; } }
          ` }} />
        </div>
      </section>

      {/* CHIROPRACTIC EXPERTISE */}
      <section style={{ padding: "64px 24px", background: COLORS.navy }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: 32 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: COLORS.mint, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 10 }}>Our Chiropractic Expertise</div>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(22px,2.6vw,28px)", color: "#fff", margin: "0 0 10px" }}>We Know <em style={{ color: COLORS.mint, fontStyle: "italic" }}>Chiropractic Billing</em> Inside and Out</h2>
            <p style={{ fontSize: 13.5, color: "rgba(255,255,255,.6)", maxWidth: 640 }}>Our team bills for all chiropractic practice types — solo DCs to multi-provider clinics — across every major payer in all 50 states.</p>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }} className="expertise-grid">
            {[
              { tag: "Medicare", name: "Medicare Chiropractic Billing — All 50 States", desc: "Spinal manipulation-only coverage (CPT 98940–98942), ABN requirements, and maintenance care documentation rules — keeping your chiropractic practice compliant and audit-ready." },
              { tag: "Auto Accidents", name: "Personal Injury & PIP Billing — All States", desc: "MedPay, PIP, at-fault liability, and attorney lien coordination across all state laws — from Florida's no-fault PIP rules to state-specific PI billing requirements nationwide." },
              { tag: "Cash Flow", name: "Chiropractic Denial Prevention & Recovery", desc: "We proactively target the most common chiropractic denial reasons — medical necessity, visit limits, incorrect modifiers — before they happen, and aggressively appeal every wrongful denial." },
              { tag: "Multi-Provider", name: "Multi-Provider Chiropractic Practice Billing", desc: "Scalable billing for growing chiropractic practices anywhere in the USA with multiple DCs, massage therapists, decompression, laser therapy, and shockwave services — all managed remotely." },
            ].map((s, i) => (
              <motion.div key={s.tag} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.08, duration: 0.5 }} whileHover={{ background: "rgba(255,255,255,.1)" }}
                style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 14, padding: 20 }}>
                <div style={{ display: "inline-block", fontSize: 10, fontWeight: 700, color: COLORS.mint, letterSpacing: ".06em", textTransform: "uppercase", marginBottom: 10 }}>{s.tag}</div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: "#fff", marginBottom: 8 }}>{s.name}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,.6)", lineHeight: 1.6 }}>{s.desc}</div>
              </motion.div>
            ))}
          </div>
          <style dangerouslySetInnerHTML={{ __html: `@media (max-width: 900px) { .expertise-grid { grid-template-columns: 1fr 1fr !important; } } @media (max-width: 540px) { .expertise-grid { grid-template-columns: 1fr !important; } }` }} />
        </div>
      </section>

      {/* FREE AUDIT — index-form-1 */}
      <section style={{ padding: "0 24px 72px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44, alignItems: "start" }} className="audit-grid">
          <div>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: COLORS.teal, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 10 }}>Free Chiropractic Billing Audit — No Cost, No Obligation</div>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(22px,2.6vw,28px)", color: COLORS.navy, margin: "0 0 16px" }}>Discover How Much Revenue Your Chiropractic Practice Is <em>Leaving on the Table</em></h2>
            <p style={{ fontSize: 14.5, color: COLORS.gray, lineHeight: 1.8, marginBottom: 18 }}>
              Most chiropractic practices nationwide are losing 15–25% of collectible revenue to preventable billing
              errors, unworked denials, and coding mistakes. Our free 30-day chiropractic billing audit identifies
              every dollar you&apos;re missing — at zero cost and zero obligation, no matter where your practice is
              located.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
              {[
                "Full review of your last 30 days of chiropractic claim submissions",
                "Chiropractic denial pattern analysis — by payer, by code, by provider",
                "CPT code accuracy review: 98940, 98941, 98942, modifiers, and E&M codes",
                "Medicare and state-specific personal injury billing compliance check",
                "Estimated monthly revenue recovery opportunity — in dollars",
                "Written report delivered to your practice within 5 business days",
              ].map((t) => (
                <div key={t} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13, color: "#3a4a48" }}>
                  <CheckCircle2 size={16} color={COLORS.teal} style={{ flexShrink: 0, marginTop: 2 }} />
                  {t}
                </div>
              ))}
            </div>
            <p style={{ fontSize: 12.5, color: COLORS.gray, display: "flex", alignItems: "flex-start", gap: 6 }}>
              <MapPin size={14} color={COLORS.gray} style={{ flexShrink: 0, marginTop: 2 }} />
              Serving Lake Mary, Orlando, Sanford, Heathrow, Longwood, Altamonte Springs, Winter Park, Kissimmee, and all nationwide.
            </p>
            <a href="/revenuescan" style={{ display: "block", marginTop: 18, padding: "16px 18px", borderRadius: 12, background: COLORS.navy, color: "#fff", textDecoration: "none" }}>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: "#7fd8c9", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 4 }}>Want numbers right now?</div>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Try RevenueScan — our free, instant self-service revenue audit →</div>
              <div style={{ fontSize: 13, color: "#cfe9e4", lineHeight: 1.6 }}>Enter your totals by payer and see how your collection rate, denial rate and aged A/R compare with industry benchmarks in about five minutes.</div>
            </a>
          </div>

          <div style={{ background: "#fff", border: `1px solid ${COLORS.grayLight}`, borderRadius: 16, padding: 28, boxShadow: "0 8px 28px rgba(13,51,73,.08)" }}>
            {auditSubmitted ? (
              <div style={{ textAlign: "center", padding: "40px 10px" }}>
                <CheckCircle2 size={40} color={COLORS.teal} style={{ marginBottom: 14 }} />
                <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.navy, marginBottom: 8 }}>Audit Request Received!</div>
                <div style={{ fontSize: 13, color: COLORS.gray }}>We&apos;ll contact you within 24 hours.</div>
                <RevenueScanNudge />
              </div>
            ) : (
              <form name="index-form-1" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleAuditSubmit}>
                <input type="hidden" name="form-name" value="index-form-1" />
                <input type="hidden" name="bot-field" style={{ display: "none" }} />
                <h3 style={{ fontFamily: "Georgia, serif", fontSize: 18, color: COLORS.navy, marginBottom: 6 }}>Request Your Free Billing Audit</h3>
                <p style={{ fontSize: 12.5, color: COLORS.gray, marginBottom: 18 }}>Fill out the form and we&apos;ll contact you within 24 hours.</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }} className="form-row">
                  <div><label style={labelStyle}>First Name *</label><input aria-label="First Name" name="first_name" required style={inputStyle} placeholder="Mark" /></div>
                  <div><label style={labelStyle}>Last Name *</label><input aria-label="Last Name" name="last_name" required style={inputStyle} placeholder="Smith" /></div>
                </div>
                <div style={{ marginBottom: 12 }}><label style={labelStyle}>Practice Name *</label><input aria-label="Practice Name" name="practice_name" required style={inputStyle} placeholder="Your Chiropractic Office" /></div>
                <div style={{ marginBottom: 12 }}><label style={labelStyle}>Phone Number *</label><input aria-label="Phone Number" name="phone" type="tel" required style={inputStyle} placeholder="(321) 414-1896" /></div>
                <div style={{ marginBottom: 12 }}><label style={labelStyle}>Email Address *</label><input aria-label="Email Address" name="email" type="email" required style={inputStyle} placeholder="doctor@yourpractice.com" /></div>
                <div style={{ marginBottom: 18 }}>
                  <label style={labelStyle}>Current Billing Software</label>
                  <select aria-label="Current Billing Software" name="billing_software" style={inputStyle} defaultValue="">
                    <option value="">Select your EHR / software...</option>
                    <option>ChiroTouch</option><option>Jane App</option><option>ECLIPSE</option>
                    <option>Genesis Chiropractic</option><option>Billing in-house (no software)</option><option>Other</option>
                  </select>
                </div>
                <button type="submit" disabled={auditSubmitting} style={{ width: "100%", background: COLORS.teal, color: "#fff", border: "none", padding: 13, borderRadius: 9, fontWeight: 600, fontSize: 14, cursor: auditSubmitting ? "default" : "pointer", opacity: auditSubmitting ? 0.7 : 1 }}>
                  {auditSubmitting ? "Sending..." : "Request My Free Audit — No Cost →"}
                </button>
                <p style={{ fontSize: 10.5, color: COLORS.gray, textAlign: "center", marginTop: 10, display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}><Lock size={11} color={COLORS.gray} /> HIPAA-compliant · Your info is never sold · No obligation, ever</p>
                <p style={{ fontSize: 10.5, color: COLORS.gray, textAlign: "center", margin: "6px 0 0", lineHeight: 1.5 }}>We use your information only to respond to your request and never sell it. See our <Link href="/privacy-policy" style={{ color: COLORS.teal, textDecoration: "underline" }}>Privacy Policy</Link>.</p>
              </form>
            )}
          </div>
        </div>
        <style dangerouslySetInnerHTML={{ __html: `@media (max-width: 860px) { .audit-grid { grid-template-columns: 1fr !important; } .form-row { grid-template-columns: 1fr !important; } }
          @keyframes imgPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.08); } }
          .img-anim { animation: imgPulse 5s ease-in-out infinite; }
          .img-anim-wrap { position: relative; overflow: hidden; }
          .img-anim-wrap::after { content:''; position:absolute; inset:0; background:linear-gradient(120deg,transparent 25%,rgba(42,157,143,.16) 50%,transparent 75%); transform:translateX(-100%); transition:transform 0.7s ease; pointer-events:none; }
          .img-anim-wrap:hover::after { transform:translateX(100%); }
          .img-anim-wrap:hover .img-anim { animation-play-state: running; }
        ` }} />
      </section>

      {/* FAQ */}
      <section style={{ padding: "0 24px 72px", background: "#F8FAFA" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "56px 0" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: COLORS.teal, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 8 }}>Chiropractic Billing FAQs</div>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(22px,2.6vw,28px)", color: COLORS.navy, margin: 0 }}>Your Chiropractic Billing <em>Questions — Answered</em></h2>
          </div>
          {HOME_FAQS.map((f, i) => <HomeFAQItem key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />)}
        </div>
      </section>

      <Footer />
    </div>
  );
}

const labelStyle = { fontSize: 11.5, fontWeight: 600, color: "#334443", display: "block", marginBottom: 4 };
const inputStyle = { width: "100%", padding: "9px 11px", border: `1px solid ${COLORS.grayLight}`, borderRadius: 8, fontSize: 13, boxSizing: "border-box", outline: "none" };
