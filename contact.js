/* ── contact.js — Google Sheets (Apps Script web app) ──────────────────────── */

const MESSAGE_MAX_LEN = 200;
const EMAIL_MAX_LEN   = 50;

function isValidEmail(email) {
  return email.length <= EMAIL_MAX_LEN && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function hasFullName(name) {
  return name.trim().split(/\s+/).filter(Boolean).length >= 2;
}

async function handleSubmit(e) {
  e.preventDefault();
  const name    = document.getElementById('cf-name').value.trim();
  const email   = document.getElementById('cf-email').value.trim();
  const message = document.getElementById('cf-message').value.trim();
  const btn     = document.getElementById('btn-submit');
  const status  = document.getElementById('form-status');
  if (!name || !email || !message) return;

  status.textContent = ''; status.className = 'form-status';
  if (!hasFullName(name)) {
    status.textContent = 'Please enter your first and last name.';
    status.className = 'form-status error';
    return;
  }
  if (!isValidEmail(email)) {
    status.textContent = 'Please enter a valid email address.';
    status.className = 'form-status error';
    return;
  }
  if (message.length > MESSAGE_MAX_LEN) {
    status.textContent = `Message must be ${MESSAGE_MAX_LEN} characters or fewer.`;
    status.className = 'form-status error';
    return;
  }

  btn.disabled = true; btn.textContent = 'Sending...';
  try {
    await saveToSheet(name, email, message);
    status.textContent = "Message sent! I'll get back to you soon.";
    status.className = 'form-status success';
    document.getElementById('contact-form').reset();
  } catch (err) {
    console.error('Form error:', err);
    const messages = {
      rate_limited:      "You've reached the submission limit for now — please email me directly.",
      invalid_name:      'Please enter your first and last name.',
      invalid_email:     'Please enter a valid email address.',
      message_too_long:  `Message must be ${MESSAGE_MAX_LEN} characters or fewer.`,
    };
    status.textContent = messages[err.message] || 'Something went wrong. Please email me directly.';
    status.className = 'form-status error';
  } finally {
    btn.disabled = false; btn.textContent = 'Send message';
  }
}

async function getClientIp() {
  try {
    const res = await fetch('https://api.ipify.org?format=json');
    const data = await res.json();
    return data.ip;
  } catch {
    return '';
  }
}

async function saveToSheet(name, email, message) {
  const url = CONFIG.sheetWebAppUrl;
  if (!url) { console.warn('Sheet web app URL not configured'); return; }
  const ip = await getClientIp();
  // text/plain avoids a CORS preflight, which Apps Script web apps don't handle
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ name, email, message, source: 'portfolio', ip }),
  });
  const data = await res.json();
  if (!data.ok) throw new Error(data.error || 'unknown_error');
}
