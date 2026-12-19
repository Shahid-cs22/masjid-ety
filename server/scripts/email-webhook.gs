/**
 * Google Apps Script Email Webhook for Eathamozhi Masjid
 *
 * Setup:
 * 1. Go to https://script.google.com (signed in as masjidety@gmail.com)
 * 2. Create a New Project and paste this code
 * 3. Replace WEBHOOK_SECRET below with the EMAIL_WEBHOOK_SECRET from server/.env
 * 4. Click Deploy -> New deployment -> Web app
 *    - Execute as: Me (masjidety@gmail.com)
 *    - Who has access: Anyone
 * 5. Copy the Web app URL into server/.env as EMAIL_WEBHOOK_URL=<url>
 */

const WEBHOOK_SECRET = 'PASTE_YOUR_EMAIL_WEBHOOK_SECRET_HERE';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || '{}');

    if (!data.secret || data.secret !== WEBHOOK_SECRET) {
      return ContentService.createTextOutput(
        JSON.stringify({ error: 'Unauthorized' })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    if (!data.to || !data.subject || !data.html) {
      return ContentService.createTextOutput(
        JSON.stringify({ error: 'Missing required fields (to, subject, html)' })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    MailApp.sendEmail({
      to: data.to,
      subject: data.subject,
      htmlBody: data.html,
      name: 'Eathamozhi Masjid'
    });

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ error: err.message })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
