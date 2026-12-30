
/* ============================================================
   1000 תרגילי SQL מכל הרמות — לוגיקת הסימולטור
   מסד הנתונים רץ בדפדפן (SQLite דרך sql.js) ומשובץ בקובץ עצמו,
   ולכן הדף עובד גם בלי חיבור לאינטרנט.
   ============================================================ */
(function () {
'use strict';

var EX = window.SQL200_EXERCISES || [];
var $ = function (id) { return document.getElementById(id); };



function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

/* ---------- אחסון מקומי ---------- */
var KEY = { done: 'sqlhw1000_done', code: 'sqlhw1000_code', xp: 'sqlhw1000_xp', last: 'sqlhw1000_last',
            seen: 'sqlhw1000_seen', ui: 'sqlhw1000_ui' };
var store = {
  get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

/* ----------------------------------------------------------------------------
   ניקוי חד-פעמי של טיוטות שהן למעשה השלד הישן.
   עד לשינוי, העורך נפתח עם חצי שאילתה כתובה. הקוד הזה נשמר בדפדפן
   כטיוטה, ולכן היה חוזר לעורך גם אחרי שהשלדים רוקנו. נמחקות רק טיוטות
   שתוכנן זהה בדיוק לאחד מהשלדים הישנים — קוד שהתלמיד כתב בעצמו נשאר.
   ---------------------------------------------------------------------------- */
var OLD_STARTERS = ["SELECT", "SELECT *", "SELECT\nFROM products", "SELECT name", "SELECT order_id,", "SELECT name, department", "SELECT name,", "SELECT name, price", "SELECT order_id, product_id", "SELECT employee_id,", "SELECT * FROM products", "SELECT name, city\nFROM customers", "SELECT\nFROM order_items", "SELECT * FROM customers", "SELECT name, department\nFROM employees", "SELECT name, country", "SELECT order_id, status\nFROM orders", "SELECT name, price\nFROM products", "SELECT name, price FROM products", "SELECT name, salary\nFROM employees", "SELECT name, stock", "SELECT name, city\nFROM customers\nWHERE country = 'Israel'", "SELECT name, country\nFROM customers\nWHERE country = 'UK'", "SELECT name, is_active\nFROM customers", "SELECT name, price\nFROM products\nWHERE price >= 100", "SELECT name, country, is_active\nFROM customers", "SELECT order_id, order_date\nFROM orders", "SELECT name, signup_date", "SELECT customer_id, name\nFROM customers", "SELECT name, category\nFROM products", "SELECT order_id, customer_id, total", "SELECT name, price\nFROM products\nWHERE category = 'Electronics'", "SELECT order_id, product_id, quantity * unit_price\nFROM order_items", "SELECT name\nFROM products", "SELECT name, department, salary\nFROM employees", "SELECT name, country\nFROM customers", "SELECT name, hire_date\nFROM employees", "SELECT name, price * stock\nFROM products", "SELECT product_id, name\nFROM products", "SELECT name, price\nFROM products\nORDER BY price DESC", "SELECT order_id, total\nFROM orders", "SELECT country\nFROM customers", "SELECT city\nFROM customers", "SELECT country, is_active\nFROM customers", "SELECT COUNT(*)\nFROM products", "SELECT order_id, customer_id, total\nFROM orders", "SELECT order_id, customer_id\nFROM orders", "SELECT name, signup_date\nFROM customers", "SELECT name\nFROM customers", "SELECT employee_id, name\nFROM employees\nWHERE manager_id = NULL", "SELECT name, manager_id\nFROM employees", "SELECT name, country\nFROM customers\nWHERE is_active = 1", "SELECT name\nFROM products\nWHERE price > 1000", "SELECT product_id, quantity, unit_price\nFROM order_items\nWHERE order_id = 101", "SELECT name, price\nFROM products\nWHERE category = 'Furniture'", "SELECT name, salary\nFROM employees\nWHERE department = 'IT'", "SELECT name\nFROM employees\nWHERE department = 'Sales'", "SELECT name, price, stock\nFROM products", "SELECT order_id, status\nFROM orders\nWHERE status = 'pending'", "SELECT name\nFROM customers\nWHERE country = 'Israel'", "SELECT name\nFROM products\nWHERE category = 'Electronics'", "SELECT name\nFROM employees\nWHERE department = 'Support'", "SELECT order_id, order_date\nFROM orders\nWHERE status = 'cancelled'", "SELECT name, LENGTH(name)\nFROM employees\nWHERE department = 'Marketing'", "SELECT name\nFROM customers\nWHERE country = 'UK'", "SELECT\nFROM customers", "SELECT COUNT(*)\nFROM orders", "SELECT COUNT(*)\nFROM customers", "SELECT COUNT(city)\nFROM customers", "SELECT COUNT(customer_id)\nFROM orders", "SELECT total\nFROM orders", "SELECT ROUND(SUM(total), 2)\nFROM orders", "SELECT quantity\nFROM order_items", "SELECT price\nFROM products", "SELECT name, salary\nFROM employees\nWHERE department = 'Sales'", "SELECT salary\nFROM employees", "SELECT MIN(price)\nFROM products", "SELECT order_date\nFROM orders", "SELECT hire_date\nFROM employees\nWHERE department = 'Support'", "SELECT quantity * unit_price\nFROM order_items", "SELECT ROUND(SUM(quantity * unit_price), 2)\nFROM order_items", "SELECT COUNT(*)\nFROM orders\nWHERE status = 'completed'", "SELECT COUNT(*), MIN(price)\nFROM products", "SELECT status\nFROM orders", "SELECT category\nFROM products", "SELECT department\nFROM employees", "SELECT status, SUM(total)\nFROM orders", "SELECT category, AVG(price)\nFROM products", "SELECT department, MIN(salary)\nFROM employees", "SELECT customer_id\nFROM orders", "SELECT product_id, quantity\nFROM order_items", "SELECT customer_id, status\nFROM orders", "SELECT category, COUNT(*)\nFROM products", "SELECT category, MAX(price)\nFROM products", "SELECT order_date, COUNT(*)\nFROM orders", "SELECT category, COUNT(*)\nFROM products\nGROUP BY category", "SELECT department, COUNT(*)\nFROM employees\nGROUP BY department", "SELECT country, COUNT(*)\nFROM customers\nGROUP BY country", "SELECT customer_id, SUM(total)\nFROM orders\nGROUP BY customer_id", "SELECT customer_id, COUNT(*)\nFROM orders\nWHERE status = 'completed'", "SELECT order_id\nFROM orders", "SELECT order_id, total\nFROM orders\nWHERE status = 'pending'", "SELECT o.order_id\nFROM orders o", "SELECT total\nFROM orders o", "SELECT order_id, product_id, quantity\nFROM order_items\nWHERE order_id = 101", "SELECT oi.order_id, oi.quantity\nFROM order_items oi", "SELECT oi.quantity\nFROM order_items oi", "SELECT oi.order_id, oi.product_id, oi.quantity\nFROM order_items oi", "SELECT c.name\nFROM customers c", "SELECT c.name\nFROM customers c\nWHERE c.country = 'Israel'", "SELECT c.name\nFROM customers c\nLEFT JOIN orders o ON c.customer_id = o.customer_id", "SELECT e.name\nFROM employees e", "SELECT COUNT(*)\nFROM orders o", "SELECT COUNT(*)\nFROM order_items oi", "SELECT c.name\nFROM orders o\nINNER JOIN customers c ON o.customer_id = c.customer_id", "SELECT c.country\nFROM orders o\nINNER JOIN customers c ON o.customer_id = c.customer_id", "SELECT p.category\nFROM order_items oi\nINNER JOIN products p ON oi.product_id = p.product_id", "SELECT name,\n  CASE\n  END\nFROM products", "SELECT SUM(\n)\nFROM orders", "SELECT strftime('%Y', hire_date)\nFROM employees", "SELECT strftime('%m', order_date), COUNT(*)\nFROM orders", "SELECT order_id\nFROM orders\nWHERE customer_id = 1", "SELECT name, hire_date\nFROM employees\nWHERE department = 'Support'", "SELECT name, LENGTH(name)\nFROM products", "SELECT name\nFROM products\nWHERE name LIKE 'Laptop%'", "SELECT category\nFROM products\nGROUP BY category", "SELECT order_id, strftime('%m', order_date)\nFROM orders", "SELECT o.order_id, o.total\nFROM orders o", "SELECT category, ROUND(AVG(price), 2)\nFROM products", "SELECT status, COUNT(*)\nFROM orders\nGROUP BY status", "SELECT c.name, COUNT(*)\nFROM orders o\nINNER JOIN customers c ON o.customer_id = c.customer_id", "SELECT o.order_id, c.name\nFROM orders o\nINNER JOIN customers c ON o.customer_id = c.customer_id", "SELECT strftime('%Y-%m', order_date), SUM(total)\nFROM orders", "SELECT p.name, SUM(oi.quantity)\nFROM order_items oi\nINNER JOIN products p ON oi.product_id = p.product_id"];

(function clearLegacyDrafts() {
  if (store.get('sqlhw1000_blank', false)) return;
  try {
    var norm = function (s) { return String(s || '').replace(/\r/g, '').trim(); };
    var known = {};
    for (var i = 0; i < OLD_STARTERS.length; i++) known[norm(OLD_STARTERS[i])] = true;
    var drafts = store.get(KEY.code, {}), kept = {};
    for (var k in drafts) if (drafts.hasOwnProperty(k)) {
      if (!known[norm(drafts[k])]) kept[k] = drafts[k];
    }
    store.set(KEY.code, kept);
  } catch (e) {}
  store.set('sqlhw1000_blank', true);
})();

var state = {
  db: null, ready: false, editor: null, cur: null,
  done: store.get(KEY.done, {}),
  xp: store.get(KEY.xp, 0),
  drafts: store.get(KEY.code, {}),
  seenSolution: store.get(KEY.seen, {}),
  search: '', filter: 'all', topic: 0,
  /* האם אזור הדאטה והפלט הצפוי פתוחים — נשמר בין ביקורים */
  ui: store.get(KEY.ui, { data: true, expected: true }),
  _saveTimer: null
};

function saveProgress() {
  store.set(KEY.done, state.done);
  store.set(KEY.xp, state.xp);
  store.set(KEY.seen, state.seenSolution);
}

var toastTimer;
function toast(msg, ms) {
  var el = $('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.classList.remove('show'); }, ms || 2200);
}

var DIFF_LABEL = {1:'קל', 2:'בינוני', 3:'קשה', 4:'מומחה'};
var DIFF_CSS   = {1:'d-easy', 2:'d-med', 3:'d-hard', 4:'d-expert'};
function DIFF_NAME(x){ return DIFF_LABEL[x.diff] || 'בינוני'; }
function DIFF_CLASS(x){ return DIFF_CSS[x.diff] || 'd-med'; }
var TOPIC_NAME = {"1": "SELECT ובחירת עמודות", "2": "WHERE — סינון שורות", "3": "AND, OR ו-NOT", "4": "ORDER BY ו-LIMIT", "5": "DISTINCT וספירה בסיסית", "6": "IN, BETWEEN ו-LIKE", "7": "NULL — IS NULL ו-IS NOT NULL", "8": "חישובים, עמודות מחושבות וכינויים", "9": "פונקציות צבירה", "10": "GROUP BY", "11": "HAVING", "12": "CASE WHEN", "13": "INNER JOIN", "14": "LEFT JOIN", "15": "חיבור שלוש טבלאות ויותר", "16": "טבלאות קשר — יחס רבים לרבים", "17": "תת-שאילתות ב-WHERE", "18": "תת-שאילתות בעמודות וב-FROM", "19": "UNION ו-UNION ALL", "20": "פונקציות טקסט", "21": "פונקציות תאריך", "22": "מספרים, עיגול ואחוזים", "23": "COALESCE, IFNULL ו-NULLIF", "24": "צבירה מותנית", "25": "GROUP BY מתקדם", "26": "מיון וסדר תוצאה", "27": "יחסים, שיעורים ואחוזים", "28": "דוחות בסיסיים מרובי טבלאות", "29": "ROW_NUMBER, RANK ו-DENSE_RANK", "30": "PARTITION BY", "31": "סכומים מצטברים וממוצעים נעים", "32": "LAG ו-LEAD", "33": "מסגרות חלון — ROWS ו-RANGE", "34": "NTILE ואחוזונים", "35": "CTE — פירוק שאילתה לשלבים", "36": "CTE רקורסיבי", "37": "תת-שאילתות מתואמות ו-EXISTS", "38": "חיבורים עצמיים (SELF JOIN)", "39": "ANTI-JOIN ו-SEMI-JOIN", "40": "INTERSECT ו-EXCEPT", "41": "טבלאות ציר", "42": "Top-N בכל קבוצה", "43": "רצפים, פערים ואיים", "44": "NULL ולוגיקה שלוש-ערכית", "45": "כתיבה יעילה ושכתוב שאילתות", "46": "שאילתות רב-שלביות", "47": "ניתוח קופות ורווחיות", "48": "ניתוח פרסים וקריירות", "49": "ניתוח דירוגים וביקורות", "50": "דוחות אנליסט משולבים"};

function setKernel(cls, txt) {
  var el = $('kernel');
  el.className = 'kernel' + (cls ? ' ' + cls : '');
  $('kernelTxt').textContent = txt;
}

/* ============================================================
   1. מנוע מסד הנתונים
   ============================================================ */

function b64ToBytes(s) {
  var bin = atob(s), n = bin.length, u = new Uint8Array(n);
  for (var i = 0; i < n; i++) u[i] = bin.charCodeAt(i);
  return u;
}

/** בונה מסד חדש ומריץ עליו את הסכימה. */
function buildDb(SQL) {
  var db = new SQL.Database();
  db.run(window.SQL200_SCHEMA);
  return db;
}

/**
 * מנוע מסד הנתונים.
 * זו גרסת JavaScript טהורה של SQLite — בלי WebAssembly.
 * דפדפנים מוטמעים באפליקציות חוסמים לעיתים WebAssembly לגמרי,
 * ולכן הבחירה בגרסה הזו הופכת את הדף לעצמאי בכל סביבה.
 * המנוע נשמר דחוס (578KB במקום 1.2MB) ונפרס כאן, פעם אחת.
 */
function initDb() {
  setKernel('', 'מכין את מסד הנתונים…');
  /* דחייה קצרה כדי שהדף ייצבע לפני עבודת הפריסה הכבדה */
  setTimeout(function () {
    var code;
    try {
      code = new TextDecoder('utf-8').decode(pako.inflate(b64ToBytes(window.SQL200_ASM_GZ)));
      window.SQL200_ASM_GZ = null;
    } catch (e) {
      setKernel('err', 'המנוע לא נפרס — רענן את הדף');
      console.error(e);
      return;
    }
    try {
      /* מריצים כתגית script אמיתית: ה-UMD של sql.js מגדיר משתנה גלובלי,
         ובתוך new Function הוא היה נשאר מקומי ולא מגיע ל-window. */
      var el = document.createElement('script');
      el.textContent = code + '\n;window.initSqlJs = initSqlJs;';
      document.head.appendChild(el);
      code = null;
    } catch (e) {
      setKernel('err', 'המנוע לא נטען'); console.error(e); return;
    }
    if (typeof window.initSqlJs !== 'function') {
      setKernel('err', 'המנוע לא נטען'); return;
    }
    window.initSqlJs({}).then(function (SQL) {
      window.__SQL = SQL;
      state.db = buildDb(SQL);
      state.ready = true;
      setKernel('ready', 'SQLite מוכן');
      if (state.cur) runMirror();
    }).catch(function (e) {
      setKernel('err', 'המנוע לא נטען'); console.error(e);
    });
  }, 60);
}

/**
 * מריץ שאילתה ומחזיר { ok, cols, rows, err, ms }.
 * כל הרצה נעשית על מסד נקי בלוגיקה של קריאה בלבד — התרגילים
 * הם שאילתות SELECT, ולכן אין צורך לשחזר את המסד בין הרצות.
 */
function runSql(sql) {
  if (!state.ready) return { ok: false, err: 'רגע, מתחיל את מנוע מסד הנתונים…', ms: 0 };
  var t0 = (window.performance && performance.now) ? performance.now() : 0;
  try {
    var res = state.db.exec(sql);
    var ms = t0 ? Math.round(performance.now() - t0) : 0;
    if (!res.length) return { ok: true, cols: [], rows: [], ms: ms, empty: true };
    return { ok: true, cols: res[0].columns, rows: res[0].values, ms: ms };
  } catch (e) {
    return { ok: false, err: String((e && e.message) || e), ms: 0 };
  }
}

/* ============================================================
   2. השוואת תוצאות — כך נבדק הפתרון
   ============================================================ */

function cellKey(v) {
  if (v === null || v === undefined) return ' NULL';
  if (typeof v === 'number') {
    /* 4500 ו-4500.0 הם אותו ערך; מעגלים כדי לנטרל רעש נקודה צפה */
    return 'n:' + (Math.round(v * 1e6) / 1e6);
  }
  return 's:' + String(v);
}

function rowKey(row) { return row.map(cellKey).join(''); }

/**
 * משווה בין תוצאת התלמיד לתוצאה הנכונה.
 * סדר השורות נבדק רק כשהפתרון עצמו מסתמך על ORDER BY —
 * אחרת SQL אינו מבטיח סדר, ולא הוגן להיכשל בגללו.
 */
function compareResults(got, want, opts) {
  opts = opts || {};
  if (!got.ok) return { ok: false, why: 'שגיאת SQL', detail: got.err };
  if (got.cols.length !== want.cols.length) {
    return { ok: false, why: 'מספר העמודות שונה',
             detail: 'התקבלו ' + got.cols.length + ' עמודות, נדרשות ' + want.cols.length };
  }
  if (opts.checkNames) {
    for (var i = 0; i < want.cols.length; i++) {
      if (String(got.cols[i]).toLowerCase() !== String(want.cols[i]).toLowerCase()) {
        return { ok: false, why: 'שם עמודה שונה',
                 detail: 'עמודה ' + (i + 1) + ': התקבל "' + got.cols[i] + '", נדרש "' + want.cols[i] + '"' };
      }
    }
  }
  if (got.rows.length !== want.rows.length) {
    return { ok: false, why: 'מספר השורות שונה',
             detail: 'התקבלו ' + got.rows.length + ' שורות, נדרשות ' + want.rows.length };
  }
  var a = got.rows.map(rowKey), b = want.rows.map(rowKey);
  if (!opts.ordered) { a = a.slice().sort(); b = b.slice().sort(); }
  for (var j = 0; j < a.length; j++) {
    if (a[j] !== b[j]) {
      return { ok: false,
               why: opts.ordered ? 'תוכן או סדר השורות שונה' : 'תוכן השורות שונה',
               detail: 'ההבדל הראשון בשורה ' + (j + 1) };
    }
  }
  return { ok: true };
}

/* ============================================================
   3. תצוגת תוצאות
   ============================================================ */

function renderGrid(res, maxRows) {
  if (!res.ok) {
    return '<div class="mirror-err">&#9888; ' + escapeHtml(res.err) + '</div>';
  }
  if (res.empty || !res.cols.length) {
    return '<div class="rows-note">השאילתה רצה בהצלחה אך לא החזירה שורות.</div>';
  }
  var limit = maxRows || 200;
  var shown = res.rows.slice(0, limit);
  var h = '<div class="rows-note">' + res.rows.length + ' שורות · ' + res.cols.length + ' עמודות'
        + (res.rows.length > limit ? ' (מוצגות ' + limit + ' הראשונות)' : '') + '</div>';
  h += '<div class="rgrid"><table><thead><tr>';
  res.cols.forEach(function (c) { h += '<th>' + escapeHtml(c) + '</th>'; });
  h += '</tr></thead><tbody>';
  shown.forEach(function (r) {
    h += '<tr>';
    r.forEach(function (v) {
      if (v === null || v === undefined) h += '<td class="nul">NULL</td>';
      else if (typeof v === 'number') h += '<td class="num">' + escapeHtml(v) + '</td>';
      else h += '<td>' + escapeHtml(v) + '</td>';
    });
    h += '</tr>';
  });
  return h + '</tbody></table></div>';
}

/* ---------- מצב מראה ---------- */
var MIRROR_DELAY = 600, mirrorTimer;

function scheduleMirror() {
  if (!$('tglMirror').checked) return;
  $('liveDot').className = 'live-dot on';
  clearTimeout(mirrorTimer);
  mirrorTimer = setTimeout(runMirror, MIRROR_DELAY);
}

function runMirror() {
  var sql = state.editor ? state.editor.getValue().trim() : '';
  /* השלד עצמו אינו שאילתה שלמה. הרצתו מציגה שגיאה אדומה עוד לפני
     שהתלמיד הקליד תו אחד, ולכן המראה ממתינה לשינוי ראשון. */
  var starter = (state.cur && state.cur.starter ? state.cur.starter : '').trim();
  if (sql && starter && sql === starter) {
    $('out').innerHTML = '<span class="muted">התחל להקליד שאילתה — התוצאה תופיע כאן בזמן אמת.</span>';
    $('runMs').textContent = '';
    $('liveDot').className = 'live-dot';
    return;
  }
  if (!sql) {
    $('out').innerHTML = '<span class="muted">התחל להקליד שאילתה — התוצאה תופיע כאן בזמן אמת.</span>';
    $('runMs').textContent = '';
    $('liveDot').className = 'live-dot';
    return;
  }
  $('liveDot').className = 'live-dot run';
  var res = runSql(sql);
  $('out').innerHTML = renderGrid(res, 100);
  $('runMs').textContent = res.ok ? (res.ms + 'ms') : '';
  $('liveDot').className = 'live-dot' + (res.ok ? ' on' : '');
}

/* ============================================================
   4. פאנל הדאטה
   ============================================================ */

var dataActive = null;

/** שם הטבלאות מתוך ה-snapshot הסטטי — זמין מיד, גם לפני שהמנוע נטען. */
function tableNames() { return Object.keys(window.SQL200_TABLES || {}); }

/**
 * מרנדר טבלה אחת. במסך צר כל שורה הופכת לכרטיס עם שם עמודה מול ערך,
 * ולכן אין גלילה אופקית ואין טקסט חתוך.
 */
function renderTable(name, limit, withCols) {
  var t = (window.SQL200_TABLES || {})[name];
  if (!t) return '<div class="rows-note">הטבלה ' + escapeHtml(name) + ' לא נמצאה.</div>';
  var rows = limit ? t.rows.slice(0, limit) : t.rows;
  var h = '';

  if (withCols) {
    h += '<div class="tbl-cols">';
    t.columns.forEach(function (c) {
      h += '<span class="col-chip' + (c.pk ? ' pk' : '') + '"><b>' + escapeHtml(c.name) + '</b>'
         + '<i>' + escapeHtml(c.type) + (c.pk ? ' · מפתח' : '') + '</i></span>';
    });
    h += '</div>';
  }

  h += '<div class="rows-note">' + t.rows.length + ' שורות · ' + t.columns.length + ' עמודות'
     + (limit && t.rows.length > limit ? ' · מוצגות ' + limit + ' הראשונות' : '') + '</div>';

  if (t.columns.length > 3) {
    h += '<div class="scroll-hint">אפשר להחליק את הטבלה הצידה כדי לראות את שאר העמודות</div>';
  }
  h += '<div class="rgrid"><table><thead><tr>';
  t.columns.forEach(function (c) { h += '<th>' + escapeHtml(c.name) + '</th>'; });
  h += '</tr></thead><tbody>';
  rows.forEach(function (r) {
    h += '<tr>';
    r.forEach(function (v) {
      if (v === null || v === undefined) h += '<td class="nul">NULL</td>';
      else if (typeof v === 'number') h += '<td class="num">' + escapeHtml(v) + '</td>';
      else h += '<td>' + escapeHtml(v) + '</td>';
    });
    h += '</tr>';
  });
  h += '</tbody></table></div>';
  return h;
}

function renderDataPanel() {
  var names = tableNames();
  var tabs = '';
  names.forEach(function (name) {
    tabs += '<button type="button" class="tbl-tab" data-t="' + name + '">'
          + escapeHtml(name) + '<small>' + window.SQL200_TABLES[name].rows.length + '</small></button>';
  });
  $('tblTabs').innerHTML = tabs;
  showTable(dataActive && names.indexOf(dataActive) !== -1 ? dataActive : names[0]);
}

function showTable(name) {
  if (!name) return;
  dataActive = name;
  Array.prototype.forEach.call($('tblTabs').children, function (b) {
    b.classList.toggle('on', b.dataset.t === name);
  });
  $('dpanelBody').innerHTML = renderTable(name, 0, true);
}

function setDataPanel(open, focusTable) {
  if (focusTable) dataActive = focusTable;
  $('dpanel').classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) renderDataPanel();
}

/**
 * מציג את הפלט הצפוי כטבלה אמיתית.
 * התוצאות חושבו מראש מהפתרונות, ולכן הן מוצגות מיד — גם לפני
 * שהמנוע נטען וגם בדפדפן שבו הוא כלל לא זמין.
 */
function renderExpected(x) {
  var box = $('exExpected');
  if (!box) return;
  var e = (window.SQL200_EXPECTED || {})[x.id];
  if (!e || !e.cols || !e.cols.length) { box.innerHTML = ''; return; }

  var LIMIT = 8;
  var shown = e.rows.slice(0, LIMIT);
  var open = state.ui.expected !== false;
  var h = '<button type="button" class="sec-toggle exp" data-sec="expected" aria-expanded="' + open + '">'
        + '<span class="pm" aria-hidden="true">' + (open ? '\u2212' : '+') + '</span>'
        + '<span class="sq"></span><span class="lbl">הפלט הצפוי</span>'
        + '<small>' + e.rows.length + ' שורות · ' + e.cols.length + ' עמודות'
        + (e.ordered ? ' · הסדר חשוב' : '') + '</small></button>'
        + '<div class="sec-body">';
  if (e.cols.length > 3) {
    h += '<div class="scroll-hint">אפשר להחליק את הטבלה הצידה</div>';
  }
  h += '<div class="rgrid exp-grid"><table><thead><tr>';
  e.cols.forEach(function (c) { h += '<th>' + escapeHtml(c) + '</th>'; });
  h += '</tr></thead><tbody>';
  shown.forEach(function (r) {
    h += '<tr>';
    r.forEach(function (v) {
      if (v === null || v === undefined) h += '<td class="nul">NULL</td>';
      else if (typeof v === 'number') h += '<td class="num">' + escapeHtml(v) + '</td>';
      else h += '<td>' + escapeHtml(v) + '</td>';
    });
    h += '</tr>';
  });
  h += '</tbody></table></div>';
  if (e.rows.length > LIMIT) {
    h += '<button type="button" class="dmore" id="expMore">הצג את כל ' + e.rows.length + ' השורות</button>';
  }
  box.innerHTML = h + '</div>';
  box.classList.toggle('collapsed', !open);

  var more = $('expMore');
  if (more) more.addEventListener('click', function () {
    var open = more.dataset.on === '1';
    var rows = open ? e.rows.slice(0, LIMIT) : e.rows;
    var body = box.querySelector('tbody');
    var html = '';
    rows.forEach(function (r) {
      html += '<tr>';
      r.forEach(function (v) {
        if (v === null || v === undefined) html += '<td class="nul">NULL</td>';
        else if (typeof v === 'number') html += '<td class="num">' + escapeHtml(v) + '</td>';
        else html += '<td>' + escapeHtml(v) + '</td>';
      });
      html += '</tr>';
    });
    body.innerHTML = html;
    more.dataset.on = open ? '0' : '1';
    more.textContent = open ? ('הצג את כל ' + e.rows.length + ' השורות') : 'הצג פחות';
  });
}

/* ---------- הדאטה של התרגיל הנוכחי, מוצג בדף עצמו ---------- */
/* בתצוגת טבלה כל שורה תופסת שורה אחת, ולכן אפשר להראות יותר */
function previewRows() { return window.innerWidth < 700 ? 6 : 8; }

function renderExerciseData(x) {
  var names = (x.tables || []).filter(function (n) { return (window.SQL200_TABLES || {})[n]; });
  if (!names.length) { $('exData').innerHTML = ''; return; }

  var open = state.ui.data !== false;
  var h = '<button type="button" class="sec-toggle" data-sec="data" aria-expanded="' + open + '">'
        + '<span class="pm" aria-hidden="true">' + (open ? '\u2212' : '+') + '</span>'
        + '<span class="sq"></span><span class="lbl">הדאטה של התרגיל</span>'
        + '<small>' + names.length + ' טבלאות</small></button>'
        + '<div class="sec-body">'
        + '<div class="exdata-head"><button type="button" class="exdata-all" id="exDataAll">כל הטבלאות</button></div>';

  names.forEach(function (n, i) {
    var total = window.SQL200_TABLES[n].rows.length;
    var openFirst = (i === 0 || names.length <= 2);
    h += '<div class="dtable' + (openFirst ? ' open' : '') + '" data-t="' + n + '">'
       + '<button type="button" class="dtable-h" data-toggle="' + n + '">'
       +   '<span class="chev" aria-hidden="true">▾</span>'
       +   '<span class="dname">' + escapeHtml(n) + '</span>'
       +   '<small>' + total + ' שורות</small>'
       + '</button>'
       + '<div class="dtable-b" data-body="' + n + '">' + renderTable(n, previewRows(), true)
       +   (total > previewRows()
            ? '<button type="button" class="dmore" data-more="' + n + '">הצג את כל ' + total + ' השורות</button>'
            : '')
       + '</div></div>';
  });
  $('exData').innerHTML = h + '</div>';
  $('exData').classList.toggle('collapsed', !open);
}

/** פותח או סוגר אזור שלם, ושומר את הבחירה. */
function toggleSection(which) {
  var box = which === 'data' ? $('exData') : $('exExpected');
  var open = box.classList.contains('collapsed');
  box.classList.toggle('collapsed', !open);
  var btn = box.querySelector('.sec-toggle');
  if (btn) {
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    var pm = btn.querySelector('.pm');
    if (pm) pm.textContent = open ? '\u2212' : '+';
  }
  state.ui[which] = open;
  store.set(KEY.ui, state.ui);
}

function wireExerciseData() {
  $('exExpected').addEventListener('click', function (e) {
    if (e.target.closest('[data-sec="expected"]')) toggleSection('expected');
  });

  $('exData').addEventListener('click', function (e) {
    if (e.target.closest('[data-sec="data"]')) { toggleSection('data'); return; }
    var all = e.target.closest('#exDataAll');
    if (all) { setDataPanel(true); return; }

    var more = e.target.closest('[data-more]');
    if (more) {
      var n = more.dataset.more;
      var body = $('exData').querySelector('[data-body="' + n + '"]');
      var expanded = more.dataset.on === '1';
      body.innerHTML = renderTable(n, expanded ? previewRows() : 0, true)
        + '<button type="button" class="dmore" data-more="' + n + '" data-on="' + (expanded ? '0' : '1') + '">'
        + (expanded ? 'הצג את כל ' + window.SQL200_TABLES[n].rows.length + ' השורות' : 'הצג פחות')
        + '</button>';
      return;
    }

    var head = e.target.closest('[data-toggle]');
    if (head) head.parentElement.classList.toggle('open');
  });
}

/* ============================================================
   5. השלמה אוטומטית
   ============================================================ */

var SQL_KEYWORDS = ['SELECT','FROM','WHERE','ORDER BY','GROUP BY','HAVING','LIMIT','OFFSET',
  'DISTINCT','AS','AND','OR','NOT','IN','BETWEEN','LIKE','IS NULL','IS NOT NULL','NULL',
  'JOIN','INNER JOIN','LEFT JOIN','ON','UNION','UNION ALL','CASE','WHEN','THEN','ELSE','END',
  'ASC','DESC','COUNT','SUM','AVG','MIN','MAX','ROUND','ABS','UPPER','LOWER','LENGTH',
  'SUBSTR','TRIM','REPLACE','COALESCE','IFNULL','CAST','STRFTIME','DATE'];

function sqlHint(cm) {
  var cur = cm.getCursor();
  var line = cm.getLine(cur.line);
  var start = cur.ch, end = cur.ch;
  while (start && /[\w.]/.test(line.charAt(start - 1))) start--;
  var word = line.slice(start, end);
  var wl = word.toLowerCase();
  var list = [];

  /* אחרי נקודה: העמודות של אותה טבלה */
  var dot = word.indexOf('.');
  if (dot > 0) {
    var tbl = word.slice(0, dot), rest = word.slice(dot + 1).toLowerCase();
    var cols = window.SQL200_COLUMNS[tbl] || [];
    cols.forEach(function (c) {
      if (!rest || c.toLowerCase().indexOf(rest) === 0)
        list.push({ text: tbl + '.' + c, displayText: c, className: 'hint-col' });
    });
    if (!list.length) return null;
    return { list: list, from: CodeMirror.Pos(cur.line, start), to: CodeMirror.Pos(cur.line, end) };
  }

  Object.keys(window.SQL200_COLUMNS).forEach(function (tbl) {
    if (!wl || tbl.toLowerCase().indexOf(wl) === 0)
      list.push({ text: tbl, displayText: tbl, render: renderHint('טבלה') });
  });
  var seen = {};
  Object.keys(window.SQL200_COLUMNS).forEach(function (tbl) {
    window.SQL200_COLUMNS[tbl].forEach(function (c) {
      if (seen[c]) return;
      if (!wl || c.toLowerCase().indexOf(wl) === 0) { seen[c] = 1; list.push({ text: c, displayText: c, render: renderHint('עמודה') }); }
    });
  });
  SQL_KEYWORDS.forEach(function (k) {
    if (!wl || k.toLowerCase().indexOf(wl) === 0)
      list.push({ text: k, displayText: k, render: renderHint('מילת מפתח') });
  });

  if (!list.length) return null;
  return { list: list.slice(0, 40), from: CodeMirror.Pos(cur.line, start), to: CodeMirror.Pos(cur.line, end) };
}

function renderHint(kind) {
  return function (el, self, data) {
    el.appendChild(document.createTextNode(data.displayText));
    var s = document.createElement('span');
    s.className = 'hint-kind'; s.textContent = kind;
    el.appendChild(s);
  };
}

function maybeAutoComplete(cm, change) {
  if (!$('tglAuto').checked) return;
  if (!change || change.origin !== '+input') return;
  var txt = change.text[0];
  if (!txt || !/[A-Za-z_.]/.test(txt)) return;
  var cur = cm.getCursor();
  var left = cm.getLine(cur.line).slice(0, cur.ch);
  if (/--/.test(left)) return;
  var quotes = (left.match(/['"]/g) || []).length;
  if (quotes % 2 === 1) return;
  if (txt !== '.' && !/[A-Za-z_]\w*$/.test(left)) return;
  cm.showHint({ hint: sqlHint, completeSingle: false, closeOnUnfocus: false });
}

/* ============================================================
   6. רשימת התרגילים והצגתם
   ============================================================ */

function setDrawer(open) {
  $('sidebar').classList.toggle('open', open);
  $('scrim').classList.toggle('show', open);
  $('btnDrawer').setAttribute('aria-expanded', open ? 'true' : 'false');
  $('mList').setAttribute('aria-expanded', open ? 'true' : 'false');
  $('scrim').setAttribute('aria-hidden', open ? 'false' : 'true');
  document.body.style.overflow = (open && window.innerWidth < 900) ? 'hidden' : '';
  if (open) setTimeout(function () { $('search').focus(); }, 240);
}

function step(d) {
  if (!state.cur) return;
  var i = EX.findIndex(function (e) { return e.id === state.cur.id; });
  var n = EX[i + d];
  if (n) { loadExercise(n.id); scrollToTop(); }
  else toast(d > 0 ? 'זה התרגיל האחרון' : 'זה התרגיל הראשון');
}

/* ------------------------------------------------------------------
   חלון התוצאה
   ------------------------------------------------------------------ */
var resultOpener = null;

function setResultPanel(open) {
  var p = $('rpanel');
  if (!p) return;
  p.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) {
    resultOpener = document.activeElement;
    $('rpanel').scrollTop = 0;
    var body = p.querySelector('.rpanel-body');
    if (body) body.scrollTop = 0;
    setTimeout(function () { $('btnResultClose').focus(); }, 30);
  } else if (resultOpener && resultOpener.focus) {
    resultOpener.focus();
    resultOpener = null;
  }
}

/** מציג את החלון, ומשאיר בשורת הכפתורים תווית שפותחת אותו מחדש. */
function showResult(passed, okCount, total) {
  var chip = $('btnResult');
  if (chip) {
    chip.hidden = false;
    chip.className = 'res-chip ' + (passed ? 'pass' : 'fail');
    $('resultLbl').textContent = (passed ? 'הפתרון נכון' : 'עוד לא') + ' · ' + okCount + '/' + total;
  }
  setResultPanel(true);
}

function scrollToTop() {
  var pane = document.querySelector('.pane-work');
  if (pane) pane.scrollTop = 0;
  if (window.innerWidth >= 900) return;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function syncNav() {
  if (!state.cur) return;
  var i = EX.findIndex(function (e) { return e.id === state.cur.id; });
  $('mPos').textContent = (i + 1) + ' / ' + EX.length;
  $('wPos').textContent = (i + 1) + ' / ' + EX.length;
  $('mPrev').disabled = (i <= 0);
  $('mNext').disabled = (i >= EX.length - 1);
  $('btnPrev').disabled = (i <= 0);
  $('btnNext').disabled = (i >= EX.length - 1);
}

function renderList() {
  var q = state.search.toLowerCase();
  var items = EX.filter(function (x) {
    if (state.filter === 'todo' && state.done[x.id]) return false;
    if (state.filter === 'done' && !state.done[x.id]) return false;
    if (state.topic && x.level !== state.topic) return false;
    if (q) {
      var hay = (x.title + ' ' + (x.tags || []).join(' ') + ' ' + x.id).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  });

  if (!items.length) {
    $('list').innerHTML = '<div style="padding:24px 10px;text-align:center;color:var(--tc49);font-size:13px">לא נמצאו תרגילים</div>';
    return;
  }

  var html = '', lastLevel = null;
  items.forEach(function (x) {
    if (x.level !== lastLevel) {
      lastLevel = x.level;
      var total = EX.filter(function (e) { return e.level === x.level; }).length;
      var did = EX.filter(function (e) { return e.level === x.level && state.done[e.id]; }).length;
      html += '<div class="lvl-head"><span>' + TOPIC_NAME[x.level] + '</span><span class="ln"></span>'
            + '<span style="color:var(--tc49);font-weight:500">' + did + '/' + total + '</span></div>';
    }
    var done = !!state.done[x.id];
    html += '<div class="ex-item' + (done ? ' done' : '') + (state.cur && state.cur.id === x.id ? ' active' : '') + '" data-id="' + x.id + '">'
          + '<span class="n">' + x.id + '</span>'
          + '<span class="t">' + escapeHtml(x.title) + '</span>'
          + '<span class="d-tag ' + DIFF_CLASS(x) + '">' + DIFF_NAME(x) + '</span>'
          + '<span class="st">' + (done ? '✓' : '') + '</span>'
          + '</div>';
  });
  $('list').innerHTML = html;
}

/* קישור ישיר לתרגיל: כתובת שמסתיימת ב-#ex-17 פותחת את תרגיל 17 */
function hashId() {
  var m = /^#ex-(\d+)$/.exec(location.hash);
  var id = m ? parseInt(m[1], 10) : null;
  return EX.some(function (e) { return e.id === id; }) ? id : null;
}
function copyExLink() {
  var url = location.href.split(/[?#]/)[0] + '#ex-' + state.cur.id;
  function ok() { toast('הקישור לתרגיל הועתק'); }
  function fallback() {
    var t = document.createElement('textarea'), done = false;
    t.value = url; t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    try { done = document.execCommand('copy'); } catch (e) {}
    t.remove();
    if (done) ok(); else window.prompt('העתיקו את הקישור:', url);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(ok, fallback);
  else fallback();
}

function loadExercise(id) {
  var x = EX.filter(function (e) { return e.id === id; })[0];
  if (!x) return;
  state.cur = x;
  store.set(KEY.last, id);

  /* מספר התרגיל, רמת הקושי והנושא מוצגים בשורת המטא שמתחת לכותרת,
     ולכן אין להם עוד עותק נפרד מעל ניסוח השאלה. */
  $('qbarTask').innerHTML = x.desc;

  var tbls = (x.tables || []).map(function (t) { return '<span class="tbl-pill">' + escapeHtml(t) + '</span>'; }).join('');
  $('qbarTables').innerHTML = tbls
    ? '<span class="lbl">טבלאות בתרגיל:</span>' + tbls
      + '<button type="button" class="tbl-pill" id="qbarData">להצגת הדאטה</button>'
    : '';
  var qd = $('qbarData');
  if (qd) qd.addEventListener('click', function () { setDataPanel(true, (x.tables || [])[0]); });

  renderExerciseData(x);
  renderExpected(x);

  $('exTitle').textContent = x.title;
  $('exMeta').innerHTML = '<span class="d-tag ' + DIFF_CLASS(x) + '">' + DIFF_NAME(x) + '</span>'
    + '<span class="pts">' + x.points + ' נקודות</span>'
    + '<span>·</span><span>' + TOPIC_NAME[x.level] + '</span>'
    + '<span>·</span><span>תרגיל ' + x.id + ' מתוך ' + EX.length + '</span>'
    + (x.tags || []).map(function (t) { return '<span class="tag">' + escapeHtml(t) + '</span>'; }).join('')
    + '<button type="button" class="tbl-pill" id="exLink" aria-label="העתקת קישור ישיר לתרגיל הזה">העתק קישור</button>';
  $('exLink').addEventListener('click', copyExLink);
  /* מי שהגיע בקישור ישיר ועבר תרגיל: הכתובת מתעדכנת איתו */
  if (hashId() !== null && hashId() !== id) history.replaceState(null, '', '#ex-' + id);

  var body = '<details class="disclosure hint"><summary>רמז</summary><div class="inner">' + x.hint + '</div></details>';
  body += '<details class="disclosure sol" id="solBox"><summary>הצג פתרון מלא</summary><div class="inner">'
        + '<pre>' + escapeHtml(x.solution) + '</pre>'
        + '<div style="margin-top:10px">' + x.explanation + '</div>'
        + '</div></details>';
  $('exBody').innerHTML = body;

  var solBox = $('solBox');
  solBox.addEventListener('toggle', function () {
    if (solBox.open && !state.done[x.id]) { state.seenSolution[x.id] = true; saveProgress(); }
  });

  state.editor.setValue(state.drafts[x.id] !== undefined ? state.drafts[x.id] : (x.starter || ''));
  state.editor.clearHistory();
  $('tests').className = 'tests';
  $('tests').innerHTML = '';
  setResultPanel(false);
  if ($('btnResult')) $('btnResult').hidden = true;
  $('out').innerHTML = '<span class="muted">התחל להקליד שאילתה — התוצאה תופיע כאן בזמן אמת.</span>';
  $('runMs').textContent = '';
  renderList();
  syncNav();
  setTimeout(function () { state.editor.refresh(); }, 30);
  if (window.innerWidth >= 900) setTimeout(function () { state.editor.focus(); }, 40);
  else setDrawer(false);
}

/* ============================================================
   7. בדיקת הפתרון
   ============================================================ */

function submit() {
  if (!state.ready) { toast('רגע, מתחיל את מנוע מסד הנתונים…'); return; }
  var x = state.cur;
  var sql = state.editor.getValue().trim();
  if (!sql) { toast('העורך ריק'); return; }

  $('btnSubmit').disabled = true;
  $('tests').className = 'tests show';

  var got = runSql(sql);
  var want = runSql(x.solution);
  var ordered = /\border\s+by\b/i.test(x.solution);
  var cmp = compareResults(got, want, { ordered: ordered, checkNames: !!x.checkNames });

  var rows = [
    { name: 'השאילתה רצה בלי שגיאה', ok: got.ok, msg: got.ok ? '' : got.err },
    { name: 'מספר העמודות', ok: got.ok && got.cols.length === want.cols.length,
      msg: got.ok ? ('התקבלו ' + got.cols.length + ', נדרשות ' + want.cols.length) : '' },
    { name: 'מספר השורות', ok: got.ok && got.rows.length === want.rows.length,
      msg: got.ok ? ('התקבלו ' + got.rows.length + ', נדרשות ' + want.rows.length) : '' },
    { name: ordered ? 'תוכן וסדר השורות' : 'תוכן השורות', ok: cmp.ok,
      msg: cmp.ok ? '' : (cmp.detail || '') }
  ];
  if (x.checkNames) {
    rows.splice(3, 0, { name: 'שמות העמודות', ok: cmp.ok || cmp.why !== 'שם עמודה שונה',
                        msg: cmp.why === 'שם עמודה שונה' ? cmp.detail : '' });
  }

  var passed = cmp.ok;
  var head = '<div class="tests-head ' + (passed ? 'pass' : 'fail') + '">'
           + '<span>' + (passed ? 'הפתרון נכון' : 'עוד לא') + '</span>'
           + '<span class="badge">' + rows.filter(function (r) { return r.ok; }).length + '/' + rows.length + '</span></div>';
  var html = head;
  rows.forEach(function (r) {
    html += '<div class="t-row ' + (r.ok ? 'ok' : 'no') + '"><span class="ic">' + (r.ok ? '✓' : '✗') + '</span>'
          + '<span class="nm">' + escapeHtml(r.name)
          + (r.msg ? '<span class="msg">' + escapeHtml(r.msg) + '</span>' : '') + '</span></div>';
  });

  if (passed) {
    if (!state.done[x.id]) {
      state.done[x.id] = true;
      state.xp += state.seenSolution[x.id] ? Math.round(x.points / 2) : x.points;
      saveProgress();
      updateStats();
      renderList();
      celebrate();
    }
    html += '<div class="why"><h4>למה זה עובד</h4>' + x.explanation + '</div>';
  } else {
    html += '<div class="why" style="background:var(--tc112);border-color:var(--tc113)">'
          + '<h4 style="color:var(--tc80)">מה לבדוק</h4><p>' + escapeHtml(cmp.why || 'התוצאה שונה מהנדרש') + '. '
          + 'פתח את פאנל הדאטה כדי לראות את הטבלאות, והשווה את התוצאה שלך למה שהתרגיל מבקש.</p></div>';
  }

  $('tests').innerHTML = html;
  $('out').innerHTML = renderGrid(got, 100);
  $('btnSubmit').disabled = false;

  /* התוצאה נפתחת בראש אזור השאלה, והכפתור שנלחץ יושב בתחתית העמודה.
     בלי הגלילה הזו התלמיד לוחץ "בדוק פתרון" ולא רואה שקרה משהו.
     במחשב מספיק לאפס את אזור הגלילה. בנייד גוללים את המסמך, ומחסירים
     את גובה הסרגל הדביק — אחרת שורת "עוד לא" והניקוד נעלמים מתחתיו. */
  showResult(passed, rows.filter(function (r) { return r.ok; }).length, rows.length);
}

function celebrate() {
  var div = document.createElement('div');
  div.className = 'cel';
  div.innerHTML = '<div class="cel-box"><div class="cel-t">כל הכבוד</div>'
                + '<div class="cel-s">+' + (state.seenSolution[state.cur.id] ? Math.round(state.cur.points / 2) : state.cur.points) + ' נקודות</div></div>';
  document.body.appendChild(div);
  requestAnimationFrame(function () { div.classList.add('show'); });
  var closed = false, auto;
  var close = function () {
    if (closed) return; closed = true;
    clearTimeout(auto);
    document.removeEventListener('keydown', onKey);
    div.classList.remove('show');
    setTimeout(function () { div.remove(); }, 350);
  };
  var onKey = function (e) { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  div.addEventListener('click', close);
  auto = setTimeout(close, 2200);
}

function updateStats() {
  var n = Object.keys(state.done).length;
  $('statDone').textContent = n;
  $('statXp').textContent = state.xp;
  $('statBar').style.width = Math.round(n / EX.length * 100) + '%';
}

/* ============================================================
   8. אתחול ואירועים
   ============================================================ */

function makeFallbackEditor(ta) {
  ta.style.cssText = 'width:100%;height:100%;border:0;outline:none;resize:none;'
    + 'background:var(--tc43);color:var(--tc44);padding:12px 14px;'
    + 'font:13.5px/1.7 "IBM Plex Mono",ui-monospace,Consolas,monospace;'
    + 'direction:ltr;text-align:left;box-sizing:border-box;';
  ta.setAttribute('spellcheck', 'false');
  var handlers = [];
  ta.addEventListener('input', function () {
    handlers.forEach(function (h) { h(api, { origin: '+input', text: [''] }); });
  });
  var api = {
    getValue: function () { return ta.value; },
    setValue: function (v) { ta.value = v == null ? '' : v; ta.dispatchEvent(new Event('input')); },
    on: function (ev, fn) { if (ev === 'change') handlers.push(fn); },
    refresh: function () {}, focus: function () { ta.focus(); }, clearHistory: function () {},
    isFallback: true
  };
  return api;
}

function initEditor() {
  if (typeof CodeMirror === 'undefined') {
    state.editor = makeFallbackEditor($('code'));
    state.editor.on('change', function (cm) {
      if (state.cur) {
        state.drafts[state.cur.id] = cm.getValue();
        clearTimeout(state._saveTimer);
        state._saveTimer = setTimeout(function () { store.set(KEY.code, state.drafts); }, 700);
      }
      scheduleMirror();
    });
    return;
  }
  state.editor = CodeMirror.fromTextArea($('code'), {
    mode: 'text/x-sqlite', theme: 'material-darker',
    lineNumbers: true, indentUnit: 2, tabSize: 2,
    autoCloseBrackets: true, matchBrackets: true, styleActiveLine: true,
    lineWrapping: true, direction: 'ltr',
    extraKeys: {
      'Ctrl-Space': function (cm) { cm.showHint({ hint: sqlHint, completeSingle: false }); },
      'Ctrl-Enter': function () { runMirror(); },
      'Cmd-Enter': function () { runMirror(); },
      'Shift-Ctrl-Enter': function () { submit(); },
      'Shift-Cmd-Enter': function () { submit(); },
      Tab: function (cm) {
        if (cm.somethingSelected()) cm.indentSelection('add');
        else cm.replaceSelection('  ', 'end');
      }
    }
  });
  state.editor.on('change', function (cm, change) {
    if (state.cur) {
      state.drafts[state.cur.id] = cm.getValue();
      clearTimeout(state._saveTimer);
      state._saveTimer = setTimeout(function () { store.set(KEY.code, state.drafts); }, 800);
    }
    maybeAutoComplete(cm, change);
    scheduleMirror();
  });
}

function initEvents() {
  $('list').addEventListener('click', function (e) {
    var row = e.target.closest('.ex-item');
    if (row) loadExercise(parseInt(row.dataset.id, 10));
  });
  $('search').addEventListener('input', function (e) { state.search = e.target.value; renderList(); });

  var levels = [];
  EX.forEach(function (x) { if (levels.indexOf(x.level) === -1) levels.push(x.level); });
  levels.sort(function (a, b) { return a - b; });
  var opts = '<option value="">כל הנושאים (' + EX.length + ')</option>';
  levels.forEach(function (lv) {
    var n = EX.filter(function (e) { return e.level === lv; }).length;
    opts += '<option value="' + lv + '">' + TOPIC_NAME[lv] + ' (' + n + ')</option>';
  });
  $('topic').innerHTML = opts;
  $('topic').addEventListener('change', function (e) {
    state.topic = e.target.value ? parseInt(e.target.value, 10) : 0;
    renderList();
  });

  $('filters').addEventListener('click', function (e) {
    var c = e.target.closest('.chip');
    if (!c) return;
    document.querySelectorAll('#filters .chip').forEach(function (x) { x.classList.remove('on'); });
    c.classList.add('on');
    state.filter = c.dataset.f;
    renderList();
  });

  $('btnSubmit').addEventListener('click', submit);
  $('btnRun').addEventListener('click', runMirror);
  $('btnClear').addEventListener('click', function () {
    $('out').innerHTML = '<span class="muted">התחל להקליד שאילתה — התוצאה תופיע כאן בזמן אמת.</span>';
    $('runMs').textContent = '';
  });
  $('btnReset').addEventListener('click', function () {
    if (!state.cur) return;
    state.editor.setValue(state.cur.starter || '');
    delete state.drafts[state.cur.id];
    store.set(KEY.code, state.drafts);
    toast('העורך אופס');
  });

  $('btnNext').addEventListener('click', function () { step(1); });
  $('btnPrev').addEventListener('click', function () { step(-1); });
  $('mNext').addEventListener('click', function () { step(1); });
  $('mPrev').addEventListener('click', function () { step(-1); });
  $('btnList').addEventListener('click', function (e) {
    e.stopPropagation();
    setDrawer(!$('sidebar').classList.contains('open'));
  });
  $('mList').addEventListener('click', function (e) {
    e.stopPropagation();
    setDrawer(!$('sidebar').classList.contains('open'));
  });
  $('btnCloseDrawer').addEventListener('click', function () { setDrawer(false); });
  /* הרמז והפתרון יושבים עכשיו באותה עמודה עם השאלה, ולכן אין צורך
     בכפתור שמגלגל אליהם מעמודה אחרת. */

  /* פאנל הדאטה */
  wireExerciseData();
  $('btnData').addEventListener('click', function () { setDataPanel(true); });
  $('btnDataClose').addEventListener('click', function () { setDataPanel(false); });
  $('btnResultClose').addEventListener('click', function () { setResultPanel(false); });
  $('rpanelBg').addEventListener('click', function () { setResultPanel(false); });
  $('btnResult').addEventListener('click', function () { setResultPanel(true); });
  $('dpanelBg').addEventListener('click', function () { setDataPanel(false); });
  $('tblTabs').addEventListener('click', function (e) {
    var b = e.target.closest('.tbl-tab');
    if (b) showTable(b.dataset.t);
  });

  $('tglMirror').addEventListener('change', function (e) {
    if (e.target.checked) { runMirror(); toast('מצב מראה פועל'); }
    else { $('liveDot').className = 'live-dot'; toast('מצב מראה כבוי — השתמש בכפתור הרצה'); }
  });

  $('btnDrawer').addEventListener('click', function (e) {
    e.stopPropagation();
    setDrawer(!$('sidebar').classList.contains('open'));
  });
  $('scrim').addEventListener('click', function () { setDrawer(false); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if ($('rpanel').classList.contains('open')) setResultPanel(false);
      else if ($('dpanel').classList.contains('open')) setDataPanel(false);
      else if ($('sidebar').classList.contains('open')) setDrawer(false);
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (e.shiftKey) submit(); else runMirror();
    }
  });

  window.addEventListener('resize', function () {
    if (state.editor) state.editor.refresh();
    if (window.innerWidth >= 900) { document.body.style.overflow = ''; setDrawer(false); }
  });
}

function boot() {
  if (!EX.length) {
    document.body.innerHTML = '<div style="padding:40px;text-align:center;color:var(--tc80)">'
      + 'קובץ הנתונים sql-basics-200-data.js לא נטען. ודא שהוא נמצא באותה תיקייה.</div>';
    return;
  }
  try { initEditor(); } catch (e) { try { state.editor = makeFallbackEditor($('code')); } catch (e2) {} }
  try { initDb(); } catch (e) { setKernel('', 'SQLite'); }
  try { initEvents(); } catch (e) {}
  updateStats();
  renderList();
  window.addEventListener('hashchange', function () {
    var h = hashId();
    if (h !== null && h !== state.cur.id) { loadExercise(h); scrollToTop(); }
  });
  var last = hashId() !== null ? hashId() : store.get(KEY.last, EX[0].id);
  loadExercise(EX.some(function (e) { return e.id === last; }) ? last : EX[0].id);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();

})();

