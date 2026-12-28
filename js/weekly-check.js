/* ================================================================
   每周三 weekly 确认（通知 js/notices.js 出一条，显示设置可开关）。
   逻辑按 Voidborn 自写（参考上游 tai-hub 2026-12-26 的功能规格）。

   週は太平洋時間の水曜0時に切り替わる。確認は3項目
   （原罪の転生・染料交換所・巣づくり工房）とも水曜にそろえる。
   染料交換所と巣づくり工房のリセット自体は金曜（太平洋時間）。

   保存（プロフィールごと）:
     nsKey('weeklyCheck_v1') = { off?: true, done?: ['YYYY-MM-DD', …] }
       off  … 「やらない」を選んだ（表示設定のチェックで戻せる）
       done … 「やった」を選んだ週（太平洋時間の水曜の日付。直近12週だけ残す）
   未回答の間は通知バッジを付け続ける（既読にしない。notices.js 側で扱う）。
   ================================================================ */
import { nsKey } from './state.js';
import { ptParts, ptToReal } from './pacific-time.js';

export const WEEKLY_CHECK_KEY = 'weeklyCheck_v1';
const WED = 3;

function load() {
  try {
    const v = JSON.parse(localStorage.getItem(nsKey(WEEKLY_CHECK_KEY)));
    return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  } catch (e) { return {}; }
}
function save(o) {
  try { localStorage.setItem(nsKey(WEEKLY_CHECK_KEY), JSON.stringify(o)); } catch (e) { /* noop */ }
}
const doneList = o => (Array.isArray(o.done) ? o.done.filter(x => typeof x === 'string') : []);

/** 時刻msが属する確認の週 { key:'YYYY-MM-DD'（太平洋時間の水曜）, start, end } */
export function weeklyCheckWeekAt(ms = Date.now()) {
  const p = ptParts(ms);
  const dow = new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay();
  const back = (dow - WED + 7) % 7;
  const wed = new Date(Date.UTC(p.year, p.month - 1, p.day - back));
  const key = wed.toISOString().slice(0, 10);
  const y = wed.getUTCFullYear(), m = wed.getUTCMonth() + 1, d = wed.getUTCDate();
  return { key, start: ptToReal(y, m, d, 0, 0, 0), end: new Date(ptToReal(y, m, d + 7, 0, 0, 0).getTime() - 1000) };
}

export function weeklyCheckEnabled() { return !load().off; }
export function setWeeklyCheckEnabled(on) {
  const o = load();
  if (on) delete o.off; else o.off = true;
  save(o);
}

/** 通知の「やった」「やらない」。choice: 'done' | 'skip' */
export function answerWeeklyCheck(choice, key) {
  const o = load();
  if (choice === 'skip') o.off = true;
  else if (choice === 'done') {
    const list = doneList(o).filter(k => k !== key);
    list.push(key);
    o.done = list.sort().slice(-12);
  }
  save(o);
}

/** 今の週に出すべきか（オフでなく、まだ「やった」を選んでいない週ならその週） */
export function weeklyCheckPending(ms = Date.now()) {
  const o = load();
  if (o.off) return null;
  const w = weeklyCheckWeekAt(ms);
  return doneList(o).includes(w.key) ? null : w;
}
