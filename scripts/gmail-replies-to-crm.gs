/**
 * MYRI cold-email replies → staff CRM (myrimedicalbilling.com/staff/)
 *
 * Runs inside the Gmail account that sends the "Free revenue check for …" emails.
 * Every 10 minutes it looks for replies from the last 3 days and sends each one to the
 * website, which stores it as a lead with source "Cold email reply". The CRM ignores
 * replies it already has, so running more than once never creates duplicates.
 *
 * Setup (one time):
 *  1. script.google.com → New project → paste this file → Save.
 *  2. Project Settings (gear) → Script properties → Add property:
 *       MYRI_REPLY_SECRET = the same long secret you saved in Netlify.
 *  3. Pick "install" in the function menu → Run → allow the Gmail permissions.
 */
var ENDPOINT = 'https://myrimedicalbilling.com/api/email-reply';
var SEARCH = 'subject:"Free revenue check" -from:me newer_than:3d';
var SKIP = /^(automatic reply|auto[- ]?reply|out of office|undeliverable|delivery status notification)/i;

function install() {
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('sendRepliesToCrm').timeBased().everyMinutes(10).create();
  sendRepliesToCrm();
}

function sendRepliesToCrm() {
  var secret = PropertiesService.getScriptProperties().getProperty('MYRI_REPLY_SECRET');
  if (!secret) throw new Error('Add MYRI_REPLY_SECRET under Project Settings → Script properties.');
  var me = Session.getEffectiveUser().getEmail().toLowerCase();
  var cache = CacheService.getScriptCache();
  GmailApp.search(SEARCH, 0, 50).forEach(function (thread) {
    thread.getMessages().forEach(function (m) {
      var from = parseFrom(m.getFrom());
      var id = m.getId();
      if (!from.email || from.email === me || /mailer-daemon|postmaster|no-?reply/i.test(from.email)) return;
      if (SKIP.test(m.getSubject()) || cache.get(id)) return;
      var res = UrlFetchApp.fetch(ENDPOINT, {
        method: 'post', contentType: 'application/json', muteHttpExceptions: true,
        headers: {'X-MYRI-Secret': secret},
        payload: JSON.stringify({
          message_id: id, email: from.email, name: from.name, subject: m.getSubject(),
          received_at: m.getDate().toISOString(), message: replyText(m.getPlainBody())
        })
      });
      if (res.getResponseCode() === 200) cache.put(id, '1', 21600);
      else console.error('CRM said ' + res.getResponseCode() + ': ' + res.getContentText());
    });
  });
}

function parseFrom(raw) {
  var m = String(raw).match(/^\s*"?([^"<]*)"?\s*<([^>]+)>/);
  return m ? {name: m[1].trim(), email: m[2].trim().toLowerCase()} : {name: '', email: String(raw).trim().toLowerCase()};
}

// Keeps only the new text of the reply, not the quoted original email below it.
function replyText(body) {
  var out = [];
  var lines = String(body || '').split(/\r?\n/);
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i];
    if (/^On .+wrote:\s*$/.test(line) || /^-{2,}\s*Original Message/i.test(line) || /^From: /.test(line)) break;
    if (/^>/.test(line)) continue;
    out.push(line);
  }
  return out.join('\n').trim().slice(0, 4000);
}
