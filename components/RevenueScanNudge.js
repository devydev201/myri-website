import { COLORS } from "../lib/tokens";

// Shown in form thank-you messages: offers the instant RevenueScan audit while the visitor waits for MYRI's reply.
// A plain <a> (not next/link) because /revenuescan is a standalone static page.
export default function RevenueScanNudge({ compact = false }) {
  return (
    <div
      style={{
        marginTop: compact ? 14 : 20,
        padding: compact ? "12px 14px" : "16px 18px",
        borderRadius: 12,
        background: "#eef6f4",
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: compact ? 12.5 : 13.5, color: COLORS.navy, fontWeight: 600, marginBottom: 10 }}>
        While you wait, see your numbers instantly
      </div>
      <a
        href="/revenuescan"
        style={{
          display: "inline-block",
          padding: compact ? "9px 16px" : "11px 20px",
          borderRadius: 9,
          background: COLORS.teal,
          color: "#fff",
          fontWeight: 700,
          fontSize: compact ? 13 : 14,
          textDecoration: "none",
        }}
      >
        Try RevenueScan, our free instant audit →
      </a>
    </div>
  );
}
