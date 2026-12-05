/**
 * Google Apps Script — Velvet Promise RSVP Storage (Subash Chandra Bose & Manjula)
 *
 * Works BOTH as a sheet-bound script (Extensions -> Apps Script) AND as a
 * standalone script at https://script.google.com (auto-creates your Google Sheet
 * in Google Drive and saves its ID in Script Properties).
 *
 * DEPLOYMENT:
 * 1. Click Save
 * 2. Click Deploy -> New deployment -> Web app
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 3. Authorize & copy the Web App URL (ends with /exec)
 * 4. Paste that URL into config.js -> rsvp.googleSheetWebhookUrl
 */

const SHEET_NAME = "RSVPs";
const PROP_SHEET_ID = "RSVP_SPREADSHEET_ID";
const HEADERS = [
  "Timestamp",
  "Name",
  "Mobile Number",
  "Attending",
  "Guests",
  "Blessings / Message"
];

function getOrCreateSpreadsheet() {
  let ss = SpreadsheetApp.getActiveSpreadsheet();
  if (ss) return ss;

  const props = PropertiesService.getScriptProperties();
  const savedId = props.getProperty(PROP_SHEET_ID);
  if (savedId) {
    try {
      return SpreadsheetApp.openById(savedId);
    } catch (_) {
      // Saved spreadsheet was deleted/inaccessible; create a fresh one below
    }
  }

  ss = SpreadsheetApp.create("Subash Chandra Bose & Manjula — Wedding RSVPs");
  props.setProperty(PROP_SHEET_ID, ss.getId());
  return ss;
}

function getOrCreateSheet() {
  const ss = getOrCreateSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    const firstSheet = ss.getSheets()[0];
    if (firstSheet && firstSheet.getLastRow() === 0 && firstSheet.getName() === "Sheet1") {
      firstSheet.setName(SHEET_NAME);
      sheet = firstSheet;
    } else {
      sheet = ss.insertSheet(SHEET_NAME);
    }
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return { ss, sheet };
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const data = JSON.parse(raw);
    const { sheet } = getOrCreateSheet();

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
    const { ss, sheet } = getOrCreateSheet();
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
      .createTextOutput(JSON.stringify({ ok: true, sheetUrl: ss.getUrl(), responses: rows }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err), responses: [] }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
