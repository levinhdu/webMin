const SHEET_NAME = 'LoiChucMin';

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Thời gian', 'Tên', 'Xưng hô', 'Sticker', 'Lời chúc']);
    sheet.getRange(1, 1, 1, 5).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  try {
    const sheet = getOrCreateSheet();
    const lastRow = sheet.getLastRow();
    if (lastRow <= 1) {
      return jsonResponse({ status: 'ok', wishes: [] });
    }

    const values = sheet.getRange(2, 1, lastRow - 1, 5).getValues();
    const wishes = values
      .filter((row) => row[1] || row[4])
      .map((row) => ({
        timestamp: String(row[0] || ''),
        name: String(row[1] || ''),
        relation: String(row[2] || 'Lời chúc'),
        sticker: String(row[3] || '🎂'),
        message: String(row[4] || ''),
      }))
      .reverse();

    return jsonResponse({ status: 'ok', wishes });
  } catch (err) {
    return jsonResponse({ status: 'error', message: String(err) });
  }
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const name = String(data.name || '').trim();
    const relation = String(data.relation || 'Bạn Của Ba Mẹ').trim();
    const sticker = String(data.sticker || '🎂').trim();
    const message = String(data.message || '').trim();

    if (!name || !message) {
      return jsonResponse({ status: 'error', message: 'Thiếu tên hoặc lời chúc' });
    }

    const timestamp = Utilities.formatDate(
      new Date(),
      'Asia/Ho_Chi_Minh',
      'dd/MM/yyyy HH:mm:ss'
    );

    const sheet = getOrCreateSheet();
    sheet.appendRow([timestamp, name, relation, sticker, message]);

    return jsonResponse({
      status: 'ok',
      wish: { timestamp, name, relation, sticker, message },
    });
  } catch (err) {
    return jsonResponse({ status: 'error', message: String(err) });
  }
}
