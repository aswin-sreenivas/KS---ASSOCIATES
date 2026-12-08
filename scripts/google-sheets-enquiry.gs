/**
 * K S Associates – Google Sheets Enquiry Webhook (Google Apps Script)
 *
 * Setup Instructions:
 * 1. Open Google Sheets and create a spreadsheet (optional tab name: "Enquiries").
 * 2. Click Extensions -> Apps Script.
 * 3. Paste this entire code, replacing any existing code, and click Save.
 * 4. Click Deploy -> New deployment -> Select type: Web app.
 * 5. Set "Execute as" = Me, and "Who has access" = Anyone.
 * 6. Click Deploy, authorize access, and copy the Web App URL (ends with /exec).
 * 7. Share that /exec URL or set it in src/config/site.ts (GOOGLE_SHEETS_WEBHOOK_URL).
 */

function doGet() {
  return ContentService
    .createTextOutput(
      JSON.stringify({
        status: 'ready',
        service: 'K S Associates Enquiry Webhook',
      })
    )
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Enquiries') || ss.getSheets()[0];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp',
        'Reference ID',
        'Full Name',
        'Phone',
        'Email',
        'Service Required',
        'Project Location',
        'Project Details',
      ]);
      sheet.getRange(1, 1, 1, 8).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    var data = {};
    if (e && e.parameter && Object.keys(e.parameter).length > 0) {
      data = e.parameter;
    } else if (e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    }

    sheet.appendRow([
      data.submittedAt || new Date().toISOString(),
      data.referenceId || '',
      data.fullName || '',
      data.phone || '',
      data.email || '',
      data.serviceRequired || '',
      data.projectLocation || '',
      data.projectDetails || '',
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok', referenceId: data.referenceId || '' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    if (lock.hasLock()) {
      lock.releaseLock();
    }
  }
}
