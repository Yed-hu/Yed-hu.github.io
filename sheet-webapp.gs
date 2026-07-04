/**
 * Apps Script web app that receives portfolio contact-form submissions,
 * appends them to the bound Google Sheet, and emails a notification.
 * Rate-limited per email and per IP (both client-reported — see contact.js;
 * this is abuse-friction, not a hard security boundary).
 *
 * Setup:
 *   1. Open (or create) a Google Sheet for enquiries.
 *   2. Extensions → Apps Script, delete the placeholder code, paste this file in.
 *   3. Set NOTIFY_EMAIL below to the address that should get new-enquiry alerts.
 *   4. Deploy → New deployment → type "Web app".
 *      Execute as: Me. Who has access: Anyone.
 *   5. Copy the deployment's "exec" URL into config.js as sheetWebAppUrl.
 */

const NOTIFY_EMAIL = 'yedhuprasadofficial27@gmail.com';
const RATE_LIMIT_MAX  = 5;
const RATE_LIMIT_DAYS = 7;
const MESSAGE_MAX_LEN = 200;
const EMAIL_MAX_LEN   = 50;
const EMAIL_PATTERN   = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);

    const invalid = validateInput(data);
    if (invalid) {
      return jsonOutput({ ok: false, error: invalid });
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('enquiries')
      || SpreadsheetApp.getActiveSpreadsheet().insertSheet('enquiries');

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['timestamp', 'name', 'email', 'message', 'source', 'ip']);
    }

    if (isRateLimited(sheet, data.email, data.ip)) {
      return jsonOutput({ ok: false, error: 'rate_limited' });
    }

    sheet.appendRow([
      new Date().toISOString(),
      data.name || '',
      data.email || '',
      data.message || '',
      data.source || 'portfolio',
      data.ip || '',
    ]);

    try {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        replyTo: data.email || undefined,
        subject: `Portfolio enquiry from ${data.name || 'someone'}`,
        body: `Name: ${data.name}\nEmail: ${data.email}\nIP: ${data.ip || 'unknown'}\n\n${data.message}`,
      });
    } catch (mailErr) {
      // The enquiry is already saved above — a failed notification email
      // shouldn't make the browser think the submission failed.
      console.error('MailApp failed: ' + mailErr.message);
    }

    return jsonOutput({ ok: true });
  } catch (err) {
    return jsonOutput({ ok: false, error: err.message });
  } finally {
    lock.releaseLock();
  }
}

function validateInput(data) {
  const name  = (data.name || '').trim();
  const email = (data.email || '').trim();
  if (name.split(/\s+/).filter(Boolean).length < 2) return 'invalid_name';
  if (email.length > EMAIL_MAX_LEN || !EMAIL_PATTERN.test(email)) return 'invalid_email';
  if ((data.message || '').length > MESSAGE_MAX_LEN) return 'message_too_long';
  return null;
}

function isRateLimited(sheet, email, ip) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return false;

  const rows   = sheet.getRange(2, 1, lastRow - 1, 6).getValues();
  const cutoff = new Date(Date.now() - RATE_LIMIT_DAYS * 24 * 60 * 60 * 1000);
  let emailCount = 0;
  let ipCount    = 0;

  rows.forEach(row => {
    const ts = new Date(row[0]);
    if (ts < cutoff) return;
    if (email && row[2] === email) emailCount++;
    if (ip && row[5] === ip) ipCount++;
  });

  return emailCount >= RATE_LIMIT_MAX || ipCount >= RATE_LIMIT_MAX;
}

function jsonOutput(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * One-time helper: run this manually from the editor's function dropdown
 * to trigger the OAuth consent screen for the mail-send scope. doPost()
 * can't trigger it itself when run with no arguments (it errors out before
 * reaching MailApp). Safe to delete after you've run it once successfully.
 */
function authorizeMailApp() {
  MailApp.sendEmail(Session.getActiveUser().getEmail(), 'Apps Script authorization test', 'If you got this email, MailApp is authorized.');
}
