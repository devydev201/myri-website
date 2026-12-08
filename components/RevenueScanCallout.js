import { COLORS } from "../lib/tokens";

// Inline invitation to the free RevenueScan audit for service and blog pages.
// A plain <a> (not next/link) because /revenuescan is a standalone static page.
export default function RevenueScanCallout({ heading = "Check your numbers in five minutes", children }) {
  return (
    <div
      style={{
        margin: "28px auto 0",
        maxWidth: 900,
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        padding: "20px 24px",
        borderRadius: 14,
        background: COLORS.navy,
        color: "#fff",
      }}
    >
      <div style={{ flex: "1 1 420px" }}>
        <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "#7fd8c9", marginBottom: 4 }}>
          Free tool · RevenueScan
        </div>
        <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 4 }}>{heading}</div>
        <div style={{ fontSize: 14, color: "#cfe9e4", lineHeight: 1.6 }}>
          {children ||
            "Our free chiropractic billing audit compares your collection rate, claim denial rate and A/R over 90 days with industry benchmarks. Totals only, no patient data."}
        </div>
      </div>
      <a
        href="/revenuescan"
        style={{ background: COLORS.teal, color: "#fff", padding: "11px 18px", borderRadius: 9, fontWeight: 700, fontSize: 14, textDecoration: "none", whiteSpace: "nowrap" }}
      >
        Run the free audit →
      </a>
    </div>
  );
}
