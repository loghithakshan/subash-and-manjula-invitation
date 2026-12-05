/**
 * Google Apps Script — Velvet Promise RSVP Storage (Subash Chandra Bose & Manjula)
 *
 * SETUP STEPS (2 minutes):
 * 1. Create a new Google Sheet at https://sheets.new
 * 2. Click Extensions -> Apps Script
 * 3. Delete any sample code and paste this entire script, then click Save
 * 4. Click Deploy -> New deployment -> Select type: "Web app"
 *    - Description: "Wedding RSVP"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 5. Click Deploy, authorize permissions, and copy the Web App URL (ends with /exec)
 * 6. Paste that URL into config.js -> rsvp.googleSheetWebhookUrl
 */

const SHEET_NAME = "RSVPs";
const HEADERS = [
  "Timestamp",
  "Name",
  "Mobile Number",
  "Attending",
  "Guests",
  "Blessings / Message"
];

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const data = JSON.parse(raw);
    const sheet = getOrCreateSheet();

    sheet.appendRow([
      data.submittedAt || new Date().toISOString(),
      data.name || "",
      data.phone ? "'" + String(data.phone) : "",
      data.attending || "",
      Number(data.guests || 0),
      data.notes || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  try {
    const sheet = getOrCreateSheet();
    const values = sheet.getDataRange().getValues();
    const rows = [];

    for (let i = 1; i < values.length; i++) {
      const r = values[i];
      if (!r[1] && !r[2]) continue;
      rows.push({
        submittedAt: r[0] ? String(r[0]) : "",
        name: r[1] ? String(r[1]) : "",
        phone: r[2] ? String(r[2]).replace(/^'/, "") : "",
        attending: r[3] ? String(r[3]) : "",
        guests: Number(r[4] || 0),
        notes: r[5] ? String(r[5]) : ""
      });
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, responses: rows }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err), responses: [] }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
