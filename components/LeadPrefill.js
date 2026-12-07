"use client";
import { useEffect } from "react";

// When a visitor submits one of the site's lead forms, remember their contact details for this browser tab only
// (sessionStorage, same site, never in the URL) so the RevenueScan page can prefill its report form.
// The key and fields are read by RevenueScan (devydev201/revenuescan, src/lead.mjs parsePrefill).
const FORMS = new Set(["index-form-1", "index-form-2", "claims-form-1", "contact-form-1", "pricing-form-1", "cheat-sheet-form"]);
const SOFTWARE = { chirotouch: "ChiroTouch", "jane app": "Jane", jane: "Jane", "genesis chiropractic": "Genesis", genesis: "Genesis" };
export const PREFILL_KEY = "myri-lead-prefill";

export default function LeadPrefill() {
  useEffect(() => {
    const onSubmit = (e) => {
      const form = e.target;
      if (!(form instanceof HTMLFormElement) || !FORMS.has(form.getAttribute("name"))) return;
      const d = new FormData(form);
      const get = (k) => String(d.get(k) || "").trim();
      const name = get("name") || [get("first_name"), get("last_name")].filter(Boolean).join(" ");
      const record = {
        name, practice: get("practice_name"), email: get("email"), phone: get("phone"),
        software: SOFTWARE[get("billing_software").toLowerCase()] || "", savedAt: Date.now(),
      };
      try { sessionStorage.setItem(PREFILL_KEY, JSON.stringify(record)); } catch {}
    };
    document.addEventListener("submit", onSubmit, true);
    return () => document.removeEventListener("submit", onSubmit, true);
  }, []);
  return null;
}
