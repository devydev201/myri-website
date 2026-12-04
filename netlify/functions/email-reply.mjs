// Receives replies to MYRI's cold emails from the Gmail Apps Script (scripts/gmail-replies-to-crm.gs)
// and stores each one in the staff pipeline with source "Cold email reply".
// Auth: the script sends the shared secret in the X-MYRI-Secret header. Set MYRI_REPLY_SECRET in Netlify
// (Site configuration → Environment variables) and the same value in the script's Script properties.
import {timingSafeEqual} from 'node:crypto';

const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, ' ').trim().slice(0, max);
const json = (body, status) => new Response(JSON.stringify(body), {status, headers: {'Content-Type': 'application/json'}});

function secretOk(given, expected) {
  if (!expected || expected.length < 32 || !given) return false;
  const a = Buffer.from(given), b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function replyLead(body) {
  const email = clean(body?.email, 120).toLowerCase();
  const messageId = clean(body?.message_id, 50);
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) throw Error('Invalid email');
  if (!/^[A-Za-z0-9_-]{6,50}$/.test(messageId)) throw Error('Invalid message id');
  const subject = clean(body?.subject, 300);
  const practice = clean(body?.practice, 100) || clean(subject.replace(/^(re|fwd?):\s*/gi, '').replace(/^free revenue check for\s*/i, ''), 100);
  const received = new Date(body?.received_at);
  return {
    form_name: 'cold-email-reply',
    id: `gmail-${messageId}`,
    created_at: Number.isNaN(received.getTime()) ? new Date().toISOString() : received.toISOString(),
    data: {name: clean(body?.name, 80), practice, email, message: clean(body?.message, 4000), email_subject: subject},
  };
}

export default async (req) => {
  if (req.method !== 'POST') return json({error: 'Method not allowed'}, 405);
  if (!secretOk(req.headers.get('x-myri-secret'), process.env.MYRI_REPLY_SECRET)) return json({error: 'Unauthorized'}, 401);
  let lead;
  try { lead = replyLead(await req.json()); } catch (e) { return json({error: e.message || 'Bad request'}, 400); }
  const url = process.env.MYRI_SUPABASE_URL, key = process.env.MYRI_SUPABASE_SECRET_KEY;
  if (!url || !key) return json({error: 'CRM not configured'}, 500);
  const res = await fetch(`${url}/rest/v1/rpc/myri_ingest_lead`, {
    method: 'POST', headers: {apikey: key, 'Content-Type': 'application/json'}, body: JSON.stringify({p: lead}),
  });
  if (!res.ok) { console.error('Reply ingest failed', res.status, await res.text()); return json({error: 'CRM rejected the reply'}, 502); }
  const saved = await res.json();
  return json({stored: saved !== null}, 200);
};

export const config = {path: '/api/email-reply'};
