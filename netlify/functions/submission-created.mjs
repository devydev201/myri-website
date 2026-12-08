// Netlify runs this automatically for every *verified* (spam-filtered) form submission on the site.
// It copies leads from the site's forms into Supabase so they appear in the staff dashboard at /staff.
// Forms not listed in LEAD_FORMS are ignored. Requires two environment variables, set in Netlify (never committed):
//   MYRI_SUPABASE_URL          e.g. https://<project-ref>.supabase.co
//   MYRI_SUPABASE_SECRET_KEY   a Supabase *secret* key (sb_secret_...), marked as a secret in Netlify
// The key can only call public.myri_ingest_lead, which validates and stores the lead.
const LEAD_FORMS = new Set(['revenuescan-lead', 'index-form-1', 'index-form-2', 'claims-form-1', 'contact-form-1', 'pricing-form-1', 'cheat-sheet-form']);

export default async (req) => {
  let payload;
  try { ({payload} = await req.json()); } catch { return new Response('Bad event', {status: 400}); }
  if (!LEAD_FORMS.has(payload?.form_name)) return new Response('Ignored');

  const url = process.env.MYRI_SUPABASE_URL, key = process.env.MYRI_SUPABASE_SECRET_KEY;
  if (!url || !key) { console.error('Lead not copied to Supabase: MYRI_SUPABASE_URL / MYRI_SUPABASE_SECRET_KEY not set'); return new Response('Not configured', {status: 500}); }

  const lead = {form_name: payload.form_name, id: payload.id, created_at: payload.created_at, data: payload.data};
  const res = await fetch(`${url}/rest/v1/rpc/myri_ingest_lead`, {
    method: 'POST',
    headers: {apikey: key, 'Content-Type': 'application/json'},
    body: JSON.stringify({p: lead})
  });
  if (!res.ok) {
    console.error(`Lead ${payload.form_name}/${payload.id} not copied to Supabase: HTTP ${res.status} ${(await res.text()).slice(0, 300)}`);
    return new Response('Upstream error', {status: 502});
  }
  return new Response('Stored');
};
