/**
 * 看房預約轉送：網站表單 → 這支 Apps Script → Telegram，並記一筆到試算表。
 *
 * 指令碼屬性（專案設定 → 指令碼屬性）：
 *   TG_TOKEN    Telegram 機器人 token（不要寫進程式碼）
 *   TG_CHAT_ID  要收通知的 chat id
 *   SHEET_ID    第一次執行時自動建立「看房預約紀錄」試算表並寫入
 *
 * 部署：部署 → 新增部署作業 → 網頁應用程式，執行身分「我」，存取權「所有人」。
 */

const MAX_PER_HOUR = 30;   // 全站每小時上限，防灌爆
const SAME_PHONE_SEC = 600; // 同一支電話 10 分鐘內只收一次

function doPost(e) {
  try {
    const p = (e && e.parameter) || {};
    if (p.website) return out({ ok: true });            // 機器人才會填的隱藏欄位
    const f = {
      what: clip(p.what, 30), date: clip(p.date, 20), time: clip(p.time, 30),
      name: clip(p.name, 30), phone: clip(p.phone, 30), note: clip(p.note, 300)
    };
    if (!f.what || !f.date || !f.time || !f.name || !f.phone) return out({ ok: false, error: '資料不完整' });
    const digits = f.phone.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15) return out({ ok: false, error: '電話格式不對' });

    const cache = CacheService.getScriptCache();
    if (cache.get('ph_' + digits)) return out({ ok: true, dup: true });
    const n = Number(cache.get('count') || 0);
    if (n >= MAX_PER_HOUR) return out({ ok: false, error: '目前預約太多，請稍後再試' });
    cache.put('count', String(n + 1), 3600);
    cache.put('ph_' + digits, '1', SAME_PHONE_SEC);

    const props = PropertiesService.getScriptProperties();
    const text = [
      '🏠 新的看房預約',
      '物件：' + f.what,
      '日期：' + f.date,
      '時間：' + f.time,
      '稱呼：' + f.name,
      '電話：' + f.phone,
      f.note ? '備註：' + f.note : ''
    ].filter(Boolean).join('\n');

    logRow(props, f);
    const r = UrlFetchApp.fetch('https://api.telegram.org/bot' + props.getProperty('TG_TOKEN') + '/sendMessage', {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify({ chat_id: props.getProperty('TG_CHAT_ID'), text: text }),
      muteHttpExceptions: true
    });
    if (r.getResponseCode() !== 200) return out({ ok: false, error: '通知傳送失敗，請直接來電' });
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: '系統錯誤，請直接來電' });
  }
}

function doGet() {
  return out({ ok: true, service: 'rent-booking' });
}

function logRow(props, f) {
  let id = props.getProperty('SHEET_ID');
  let ss;
  if (id) ss = SpreadsheetApp.openById(id);
  else {
    ss = SpreadsheetApp.create('看房預約紀錄');
    ss.getSheets()[0].appendRow(['收到時間', '物件', '日期', '時間', '稱呼', '電話', '備註']);
    props.setProperty('SHEET_ID', ss.getId());
  }
  ss.getSheets()[0].appendRow([new Date(), f.what, f.date, f.time, f.name, "'" + f.phone, f.note]);
}

function clip(v, n) {
  return String(v || '').trim().slice(0, n);
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/** 在編輯器手動執行一次：完成授權並測試 Telegram 與試算表。 */
function testSend() {
  const res = doPost({ parameter: { what: '測試', date: '測試', time: '測試', name: '測試', phone: '0900000000', note: '這是測試訊息' } });
  Logger.log(res.getContent());
}
