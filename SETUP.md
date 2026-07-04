# Yedhu Prasad — Portfolio Setup Guide

## Stack
| Layer | Technology | Cost |
|-------|-----------|------|
| Frontend | HTML + CSS + JS | Free |
| Hosting | GitHub Pages | Free |
| Enquiry Storage + Email | Google Sheets (Apps Script web app + MailApp) | Free |

---

## File Structure
```
portfolio/
├── index.html          # Site structure (no hardcoded text)
├── style.css           # All styling
├── config.js           # ⭐ EDIT THIS FILE to update all content
├── main.js             # Reads config.js and builds the page
├── contact.js          # Google Sheets form handler
├── sheet-webapp.gs     # Apps Script code — paste into the Sheet's script editor
└── .gitignore
```

---

## Step 1 — Google Sheet + Apps Script web app
1. Create (or open) a Google Sheet to store enquiries.
2. **Extensions → Apps Script**, delete the placeholder code, paste in the contents of `sheet-webapp.gs`.
3. Set `NOTIFY_EMAIL` in the script to the address that should get new-enquiry alerts.
4. **Deploy → New deployment** → type **Web app**. Execute as **Me**, access **Anyone**.
5. Copy the deployment's `.../exec` URL.
6. Paste it into `config.js`:
```js
sheetWebAppUrl: "https://script.google.com/macros/s/XXXX/exec",
```
This URL isn't secret (it's called directly from the browser).

---

## Step 2 — Deploy to GitHub Pages
```bash
git add .
git commit -m "initial portfolio"
git push
```
Then in GitHub:
- Go to repo → **Settings → Pages**
- Source: **Deploy from a branch**
- Branch: **main** → **/ (root)**
- Click Save

Your site will be live at: `https://yed-hu.github.io/portfolio`

---

## Updating your portfolio
Everything lives in `config.js`. To update:
1. Open `config.js`
2. Edit any value — name, projects, skills, metrics, etc.
3. Save → push to GitHub → site updates automatically

---

## To update availability status
In `config.js`:
```js
openToWork: true,   // shows "Open to work" badge
openToWork: false,  // hides the badge
```
