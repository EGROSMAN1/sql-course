
// ============================================================
// CASE STUDY SIMULATOR — 10 Steps · Customer Churn Investigation
// ============================================================

const APP = {
  db: null,
  editor: null,
  currentStep: 0,
  steps: [],
  // stepState: { stepIdx: { complete, hasAttempted, lastQuery, lastResultCols, lastResultRows } }
  stepState: {},
  finalAnswers: { hypothesis: '', findings: '', recommendation: '' },
  // Database viewer
  dbViewer: {
    currentTable: 'customers',
    rowsToShow: 20,
  },
  // Autocomplete schema hints (built from SCHEMA below)
  schemaHints: {},
};

// ============ SCHEMA DEFINITION ============
const SCHEMA = [
  {
    name: 'customers',
    columns: [
      { name: 'customer_id', type: 'INTEGER', pk: true },
      { name: 'full_name', type: 'TEXT' },
      { name: 'signup_date', type: 'DATE' },
      { name: 'age', type: 'INTEGER' },
      { name: 'city', type: 'TEXT' },
      { name: 'plan_id', type: 'INTEGER', fk: 'plans' },
      { name: 'status', type: 'TEXT', note: "active / churned" },
      { name: 'churn_date', type: 'DATE' },
    ]
  },
  {
    name: 'plans',
    columns: [
      { name: 'plan_id', type: 'INTEGER', pk: true },
      { name: 'plan_name', type: 'TEXT' },
      { name: 'monthly_price', type: 'REAL' },
      { name: 'data_gb', type: 'REAL' },
      { name: 'minutes', type: 'INTEGER' },
      { name: 'sms', type: 'INTEGER' },
      { name: 'launched_date', type: 'DATE' },
    ]
  },
  {
    name: 'support_tickets',
    columns: [
      { name: 'ticket_id', type: 'INTEGER', pk: true },
      { name: 'customer_id', type: 'INTEGER', fk: 'customers' },
      { name: 'created_at', type: 'DATE' },
      { name: 'issue_type', type: 'TEXT' },
      { name: 'status', type: 'TEXT', note: "פתוח / סגור" },
      { name: 'resolution_time_hours', type: 'INTEGER' },
      { name: 'csat', type: 'INTEGER', note: '1-5' },
    ]
  },
  {
    name: 'usage_monthly',
    columns: [
      { name: 'customer_id', type: 'INTEGER', fk: 'customers' },
      { name: 'month_date', type: 'DATE' },
      { name: 'data_used_gb', type: 'REAL' },
      { name: 'minutes_used', type: 'INTEGER' },
      { name: 'overage_charges', type: 'REAL' },
      { name: 'bill_amount', type: 'REAL' },
    ]
  },
  {
    name: 'churn_events',
    columns: [
      { name: 'customer_id', type: 'INTEGER', pk: true, fk: 'customers' },
      { name: 'churn_date', type: 'DATE' },
      { name: 'reason_given', type: 'TEXT' },
    ]
  },
];

// Build autocomplete hints from SCHEMA
APP.schemaHints = SCHEMA.reduce((acc, tbl) => {
  acc[tbl.name] = tbl.columns.map(c => c.name);
  return acc;
}, {});

// ============ THE 10 STEPS ============
// Each step has: hintText (always visible when hint opened) + hintCode (locked until first attempt)
const STEPS = [
  {
    title: '1. גודל הבעיה',
    badge: 'תמונה כללית',
    question: `קודם כל בואו נבין את גודל הבעיה. <strong>כמה לקוחות סך הכל יש לחברה</strong>, וכמה מהם נטשו? <strong>מה אחוז הנטישה הכולל</strong>? ה-CMO אמר 12-13% — תוודא שאתה רואה את אותו הנתון בדאטה.`,
    hintText: `התחל עם שאילתה פשוטה על טבלת <code>customers</code>. השתמש ב-<code>COUNT</code> וב-<code>CASE WHEN</code> או <code>SUM</code> כדי לחשב את האחוז של הנוטשים.`,
    hintCode: `SELECT
  COUNT(*) AS total,
  SUM(CASE WHEN status = 'churned' THEN 1 ELSE 0 END) AS churned,
  ROUND(100.0 * SUM(CASE WHEN status = 'churned' THEN 1 ELSE 0 END) / COUNT(*), 1) AS churn_pct
FROM customers;`,
    starter: ``,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('customers')) return false;
      if (!lq.includes('count(')) return false;
      return lq.includes('churn') || lq.includes('status');
    },
    explanation: `<p><strong>הטכניקה:</strong> שילוב של <code>COUNT(*)</code> עם <code>SUM(CASE WHEN ...)</code> מאפשר לחשב סך-כל ומדד מותנה בסריקה אחת של הטבלה.</p>
<p><strong>איך זה עובד:</strong></p>
<ul>
<li><code>COUNT(*)</code> — סופר את כל השורות (כל הלקוחות).</li>
<li><code>SUM(CASE WHEN status = 'churned' THEN 1 ELSE 0 END)</code> — סופר רק את הנוטשים. ה-CASE מחזיר 1 לכל לקוח שעונה על התנאי ו-0 לאחרים, וה-SUM מצרף.</li>
<li><code>ROUND(100.0 * churned / total, 1)</code> — חישוב אחוז. <em>שים לב ל-100.0</em>: שימוש בעשרוני מכריח חלוקה מדויקת ב-SQLite, אחרת תקבל אפס.</li>
</ul>
<p><strong>למה זה חשוב:</strong> זה הדפוס הקלאסי לחישוב מדדים מותנים — במקום שאילתה כפולה (פעם לסך-הכל, פעם לסינון), הכל בסריקה אחת. ב-50 מיליון שורות זה ההבדל בין שניות לדקות.</p>`,
    insight: `<strong>גודל הבעיה התאמת:</strong> מתוך 6,000 לקוחות, כ-<code>764</code> נטשו (~<code>12.7%</code>).
    זה אכן פי 4 משיעור הנטישה ההיסטורי של 3%. אבל זה רק התחלה — עכשיו צריך להבין <em>מתי</em>, <em>מי</em>, ו<em>למה</em>.`,
  },

  {
    title: '2. מתי הקפיצה התרחשה?',
    badge: 'נתח זמן',
    question: `ה-CMO אמר ש-Q1 2026 היה הרבעון הבעייתי. <strong>תוכיח</strong>: הצג את הנטישה לפי חודשים או רבעונים. האם הקפיצה אכן ב-Q1 או שזה היה מגמה הדרגתית?`,
    hintText: `השתמש בטבלה <code>churn_events</code> והעבר את <code>churn_date</code> דרך <code>strftime</code> כדי לקבוצ לפי חודש או רבעון. שים לב לפורמט: <code>'%Y-%m'</code>.`,
    hintCode: `SELECT
  strftime('%Y-%m', churn_date) AS month,
  COUNT(*) AS churns
FROM churn_events
GROUP BY month
ORDER BY month;`,
    starter: ``,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('churn_events') && !lq.includes('churn_date')) return false;
      if (!lq.includes('group by')) return false;
      return lq.includes('strftime') || lq.includes('month') || lq.includes('quarter');
    },
    explanation: `<p><strong>הטכניקה:</strong> <code>strftime('%Y-%m', date)</code> + <code>GROUP BY</code> — אגרגציה של סדרה-זמנית לפי חודש.</p>
<p><strong>איך זה עובד:</strong></p>
<ul>
<li><code>strftime('%Y-%m', churn_date)</code> ממיר תאריך מלא (2026-01-15) למחרוזת חודש (<code>2026-01</code>).</li>
<li>ה-<code>GROUP BY</code> על המחרוזת הזו אוסף את כל הנטישות מאותו חודש לקבוצה אחת.</li>
<li><code>ORDER BY month</code> מסדר כרונולוגית — הפורמט YYYY-MM ממוין נכון גם אלפבית (זה הקסם של ISO 8601).</li>
</ul>
<p><strong>למה זה חשוב:</strong> <code>strftime</code> ב-SQLite (<code>DATE_FORMAT</code> ב-MySQL, <code>TO_CHAR</code> ב-Postgres) הוא הכלי המרכזי לאגרגציה לפי תקופות. <em>כל</em> ניתוח Time-Series מתחיל מכאן.</p>`,
    insight: `<strong>הקפיצה אכן מרוכזת ב-Q1 2026:</strong> כ-<code>85%</code> מהנטישה התרחשה בינואר-מרץ 2026.
    בחודשים קודמים היו 10-15 נטישות לחודש; בינואר-מרץ זה קפץ ל-200+ לחודש.
    זה אומר ש<em>משהו השתנה</em> בסביבת הלקוחות בתקופה הזו.`,
  },

  {
    title: '3. איזה מסלולים סובלים?',
    badge: 'פילוח לפי מסלול',
    question: `עכשיו בוא נפלח: <strong>איזה מסלולים</strong> סובלים מהנטישה הגבוהה ביותר? חשב את שיעור הנטישה לכל מסלול. האם יש מסלולים חריגים?`,
    hintText: `<code>JOIN</code> בין <code>customers</code> ל-<code>plans</code>, ואז <code>GROUP BY plan_name</code> עם חישוב אחוז כמו בשלב 1. בסוף — <code>ORDER BY churn_pct DESC</code>.`,
    hintCode: `SELECT
  p.plan_name,
  COUNT(*) AS total,
  SUM(CASE WHEN c.status = 'churned' THEN 1 ELSE 0 END) AS churned,
  ROUND(100.0 * SUM(CASE WHEN c.status = 'churned' THEN 1 ELSE 0 END) / COUNT(*), 1) AS churn_pct
FROM customers c
JOIN plans p ON c.plan_id = p.plan_id
GROUP BY p.plan_name
ORDER BY churn_pct DESC;`,
    starter: ``,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('plans') || !lq.includes('customers')) return false;
      if (!lq.includes('group by')) return false;
      if (rows && rows.length >= 2) {
        // accept any correct per-plan grouping, regardless of row order
        return JSON.stringify(rows).includes('מסלול');
      }
      return false;
    },
    explanation: `<p><strong>הטכניקה:</strong> <code>JOIN</code> בין שתי טבלאות + <code>GROUP BY</code> + חישוב אחוז מותנה.</p>
<p><strong>איך זה עובד:</strong></p>
<ul>
<li><code>JOIN plans ON customers.plan_id = plans.plan_id</code> — מחבר כל לקוח למסלול שלו דרך מפתח זר.</li>
<li><code>GROUP BY plan_name</code> — מקבץ את כל הלקוחות לפי המסלול שלהם.</li>
<li>בתוך כל קבוצה — מספר הלקוחות הכולל, מספר הנוטשים, ואחוז הנטישה לפי המסלול.</li>
</ul>
<p><strong>למה זה חשוב:</strong> ההתבוננות הראשונה במספרים גלובליים (12.7%) מסתירה את הסיפור האמיתי — <em>חלק מהמסלולים סובלים מאוד יותר מאחרים</em>. <code>GROUP BY</code> הוא הכלי שחושף הטרוגניות. זה התבנית של "פילוח" שדרושה כמעט בכל ניתוח עסקי.</p>`,
    insight: `<strong>שני המסלולים הישנים הם המקור העיקרי לבעיה:</strong>
    <ul>
      <li><code>מסלול ותיק 10</code>: <strong>~32% נטישה</strong></li>
      <li><code>מסלול ותיק 5</code>: <strong>~30% נטישה</strong></li>
      <li>כל המסלולים החדשים: <strong>4-8% נטישה</strong> בלבד</li>
    </ul>
    הפער עצום. המסלולים הישנים מהווים רק ~25% מהבסיס אבל אחראים ל-~60% מהנוטשים.`,
  },

  {
    title: '4. מה מיוחד במסלולים הישנים?',
    badge: 'אבחנה',
    question: `מצוין — אבל למה הם נוטשים? בוא נסתכל על המסלולים עצמם. <strong>מה מבדיל</strong> את <code>מסלול ותיק 5</code> ו-<code>מסלול ותיק 10</code> מהמסלולים החדשים? מחיר? כמות הדאטה? תאריך השקה?`,
    hintText: `שאילתה פשוטה על <code>plans</code> שמראה את כל המאפיינים. שים לב במיוחד ל-<code>monthly_price</code>, <code>data_gb</code>, וה-<code>launched_date</code>. אפשר גם לחשב מחיר ל-GB.`,
    hintCode: `SELECT
  plan_name,
  monthly_price,
  data_gb,
  ROUND(monthly_price / data_gb, 2) AS price_per_gb,
  launched_date
FROM plans
ORDER BY launched_date;`,
    starter: ``,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('plans')) return false;
      return lq.includes('price') || lq.includes('data_gb') || lq.includes('launched') || lq.includes('monthly');
    },
    explanation: `<p><strong>הטכניקה:</strong> השוואה בין שני סגמנטים (מסלולים ישנים מול חדשים) באמצעות <code>CASE</code> בתוך אגרגציה.</p>
<p><strong>איך זה עובד:</strong></p>
<ul>
<li>ה-<code>CASE WHEN launched_date &lt; '2023-01-01'</code> יוצר שני "דליים" (קבוצות) — ישן מול חדש.</li>
<li>ה-<code>GROUP BY</code> על הביטוי הזה מקבץ את המסלולים לשתי קבוצות בלבד.</li>
<li>מדדים מסכמים: ממוצע מחיר, סטטיסטיקות אחוז נטישה, ו-Data GB.</li>
</ul>
<p><strong>למה זה חשוב:</strong> זה הדפוס של <strong>Bucketing/Binning</strong> — הפיכת ערך רציף (תאריך) למספר קטגוריות חשובות (ישן/חדש). זה כלי קריטי בניתוח השוואתי. בלי הקיבוץ הזה היית רואה רק את הממוצע הכולל ולא היית רואה שיש פערים.</p>`,
    insight: `<strong>המסלולים הישנים יקרים יותר ומציעים פחות:</strong>
    <ul>
      <li><code>מסלול ותיק 5</code> (2018): 129 ₪ עבור <strong>5GB בלבד</strong> = 25.8 ₪/GB</li>
      <li><code>מסלול ותיק 10</code> (2019): 99 ₪ עבור <strong>10GB</strong> = 9.9 ₪/GB</li>
      <li><code>מסלול 20</code> (2022): 69 ₪ עבור 20GB = <strong>3.45 ₪/GB</strong> — פי 7 יותר משתלם ממסלול ותיק 5!</li>
    </ul>
    הלקוחות במסלולים הישנים <em>משלמים יותר ומקבלים פחות</em>. כל הצצה חטופה במחירון של מתחרה — והם מקבלים החלטה.`,
  },

  {
    title: '5. השפעת השירות',
    badge: 'גורם שני',
    question: `מסלול יקר זו רק חלק מהתמונה. <strong>האם פניות שירות פתוחות</strong> מנבאות נטישה? השווה את שיעור הנטישה בין לקוחות עם פניות פתוחות ל-90 הימים האחרונים לבין לקוחות בלי.`,
    hintText: `שלב 1: ספור לכל לקוח כמה פניות פתוחות יש לו ב-90 הימים האחרונים. שלב 2: <code>JOIN</code> חזרה ל-<code>customers</code> והשווה את שיעור הנטישה. תוכל להשתמש ב-<code>WITH</code> (CTE) כדי לסדר את הלוגיקה.`,
    hintCode: `WITH open_recent AS (
  SELECT customer_id, COUNT(*) AS open_cnt
  FROM support_tickets
  WHERE status = 'פתוח'
    AND created_at >= date('2026-01-01', '-90 days')
  GROUP BY customer_id
)
SELECT
  CASE WHEN COALESCE(o.open_cnt, 0) >= 2 THEN '2+ פניות פתוחות' ELSE '0-1 פניות' END AS bucket,
  COUNT(*) AS customers,
  ROUND(100.0 * SUM(CASE WHEN c.status='churned' THEN 1 ELSE 0 END) / COUNT(*), 1) AS churn_pct
FROM customers c
LEFT JOIN open_recent o ON c.customer_id = o.customer_id
GROUP BY bucket;`,
    starter: ``,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('support_tickets')) return false;
      if (!lq.includes('customers')) return false;
      return lq.includes('פתוח') || lq.includes("'פתוח'") || lq.includes('group by');
    },
    explanation: `<p><strong>הטכניקה:</strong> <code>LEFT JOIN</code> + <code>COUNT</code> + <code>GROUP BY</code> כדי למפות אינטראקציות שירות לכל לקוח.</p>
<p><strong>איך זה עובד:</strong></p>
<ul>
<li><code>LEFT JOIN</code> — שומר את <em>כל</em> הלקוחות, גם את אלה שלא פתחו כרטיס שירות (יקבלו NULL).</li>
<li><code>COUNT(t.ticket_id)</code> — סופר רק כרטיסים אמיתיים (NULL מתעלם), כך שלקוח בלי פניות יקבל 0.</li>
<li>ה-<code>GROUP BY</code> על סטטוס הלקוח חושף את המתאם בין כמות פניות לנטישה.</li>
</ul>
<p><strong>למה זה חשוב:</strong> ההבדל בין <code>INNER JOIN</code> ל-<code>LEFT JOIN</code> קריטי: עם INNER היית מאבד את כל הלקוחות שלא פתחו כרטיס, ומקבל תמונה מוטה. <em>תמיד שאל את עצמך</em>: "האם אני רוצה לאבד את ה-NULL או לכלול אותם?"</p>`,
    insight: `<strong>קשר חזק וברור:</strong> לקוחות עם <code>2+ פניות פתוחות</code> ב-90 הימים האחרונים
    נוטשים בשיעור של ~<code>22%</code>, לעומת ~<code>11%</code> בשאר הבסיס. <em>פי 2 סיכון</em>.
    כשפניה לא נפתרת, הלקוח מאבד אמון. זה גורם עצמאי שמצטרף לבעיית המסלולים הישנים.`,
  },

  {
    title: '6. דפוסי גלישה ו-overage',
    badge: 'גורם שלישי',
    question: `עכשיו <strong>חיובי overage</strong>. לקוחות שמשלמים פעם אחר פעם הרבה מעבר למחיר הבסיס — האם הם נוטשים יותר? ספור כמה חודשים כל לקוח חויב מעל 50% מהמחיר הבסיסי.`,
    hintText: `<code>JOIN</code> בין <code>usage_monthly</code>, <code>customers</code>, ו-<code>plans</code> כדי להשוות את ה-<code>overage_charges</code> מול <code>monthly_price</code>. אפשר להשתמש ב-CTE כדי לספור חודשי חריגה לכל לקוח, ואז להצליב מול הנטישה.`,
    hintCode: `WITH overage AS (
  SELECT u.customer_id,
         SUM(CASE WHEN u.overage_charges > 0.5 * p.monthly_price THEN 1 ELSE 0 END) AS over_months
  FROM usage_monthly u
  JOIN customers c USING(customer_id)
  JOIN plans p USING(plan_id)
  GROUP BY u.customer_id
)
SELECT
  CASE WHEN over_months >= 3 THEN '3+ חודשי overage' ELSE 'פחות' END AS bucket,
  COUNT(*) AS customers,
  ROUND(100.0 * SUM(CASE WHEN c.status='churned' THEN 1 ELSE 0 END) / COUNT(*), 1) AS churn_pct
FROM overage o
JOIN customers c USING(customer_id)
GROUP BY bucket;`,
    starter: ``,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('usage_monthly')) return false;
      return lq.includes('overage') || lq.includes('bill_amount');
    },
    explanation: `<p><strong>הטכניקה:</strong> CTE שמצליב <code>usage_monthly</code> עם <code>customers</code> ו-<code>plans</code>, סופר חודשי חריגה לכל לקוח, ואז מצליב מול הנטישה.</p>
<p><strong>איך זה עובד:</strong></p>
<ul>
<li><code>JOIN</code> בין <code>usage_monthly</code>, <code>customers</code> ו-<code>plans</code> — מאפשר להשוות את ה-<code>overage_charges</code> של כל חודש מול ה-<code>monthly_price</code> של המסלול.</li>
<li><code>SUM(CASE WHEN overage_charges &gt; 0.5 * monthly_price THEN 1 ELSE 0 END)</code> — סופר לכל לקוח כמה חודשים הוא חויב מעל 50% מעבר לבסיס.</li>
<li>ה-<code>CASE</code> החיצוני מחלק לקבוצות (3+ חודשי overage מול פחות), וה-<code>GROUP BY</code> משווה את שיעור הנטישה ביניהן.</li>
</ul>
<p><strong>למה זה חשוב:</strong> הצלחת חישוב מדד עסקי שלא קיים כעמודה בודדת — הוא נוצר מהצלבת מקורות וספירה מותנית. <em>זה הליבה של עבודת אנליסט נתונים</em>: לא רק לקרוא נתונים, אלא להרכיב מהם תובנות חדשות.</p>`,
    insight: `<strong>גם זה גורם אמיתי:</strong> לקוחות עם <code>3+ חודשי overage</code> (חויבו מעל 50%
    מעבר לבסיס) נוטשים ב-~<code>18%</code> לעומת <code>~11%</code> בשאר. החיוב המפתיע בכל חודש שוחק את הלקוח.
    <em>שים לב</em>: זה קשור למסלולים הישנים — להם יש את הגבולות הנמוכים, אז הם מתחייבים יותר ב-overage.`,
  },

  {
    title: '7. ניתוח גיאוגרפי',
    badge: 'איפה',
    question: `<strong>האם יש עיר ספציפית עם בעיה?</strong> אולי מתחרה מקומי או בעיית כיסוי? פלח את הנטישה לפי עיר וחפש חריגות.`,
    hintText: `<code>GROUP BY city</code> עם חישוב churn rate. סנן רק ערים עם מספיק לקוחות (לפחות 100) באמצעות <code>HAVING</code> — אחרת ערים קטנות יתנו לך אחוזים מטעים.`,
    hintCode: `SELECT
  city,
  COUNT(*) AS total,
  ROUND(100.0 * SUM(CASE WHEN status='churned' THEN 1 ELSE 0 END) / COUNT(*), 1) AS churn_pct
FROM customers
GROUP BY city
HAVING COUNT(*) >= 100
ORDER BY churn_pct DESC;`,
    starter: ``,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('city')) return false;
      return lq.includes('group by');
    },
    explanation: `<p><strong>הטכניקה:</strong> <code>GROUP BY city</code> + סינון <code>HAVING</code> + מיון לפי אחוז הנטישה.</p>
<p><strong>איך זה עובד:</strong></p>
<ul>
<li>קבוצה אחת לכל עיר עם החישובים שלה.</li>
<li><code>HAVING COUNT(*) &gt;= 100</code> — מסנן ערים קטנות מדי שאי-אפשר ללמוד מהן (סטטיסטיקה לא יציבה).</li>
<li><code>ORDER BY churn_pct DESC</code> — מי הכי גרוע ראשון.</li>
</ul>
<p><strong>למה זה חשוב:</strong> <code>HAVING</code> שונה מ-<code>WHERE</code>: <em>WHERE</em> מסנן <em>לפני</em> האגרגציה, <em>HAVING</em> מסנן <em>אחרי</em>. כאן צריך HAVING כי אנחנו רוצים לסנן לפי <em>COUNT</em> — שערך שלא קיים לפני האגרגציה. זה דפוס שמופיע בכמעט כל ניתוח גיאוגרפי או דמוגרפי.</p>`,
    insight: `<strong>חיפה בולטת כלפי מעלה:</strong> שיעור נטישה של ~<code>17-18%</code> לעומת ממוצע של 12-13%
    בשאר הערים. ההפרש קטן יותר מהאפקטים הקודמים, אבל מובהק.
    זה <em>עשוי</em> להעיד על קמפיין של מתחרה מקומי או בעיית רשת. שווה לבדוק עם הצוות התפעולי.`,
  },

  {
    title: '8. פילוח דמוגרפי',
    badge: 'מי',
    question: `<strong>האם הגיל משפיע על הנטישה?</strong> חלק את הלקוחות לקבוצות גיל ובדוק. שים לב שלא תמיד הגיל הוא הגורם — לפעמים זה רק קשור (correlation, not causation).`,
    hintText: `השתמש ב-<code>CASE WHEN</code> כדי לחלק את <code>age</code> לקבוצות (למשל 18-29, 30-44, 45-59, 60+) ואז <code>GROUP BY</code> על הקבוצה החדשה.`,
    hintCode: `SELECT
  CASE
    WHEN age < 30 THEN '18-29'
    WHEN age < 45 THEN '30-44'
    WHEN age < 60 THEN '45-59'
    ELSE '60+'
  END AS age_group,
  COUNT(*) AS total,
  ROUND(100.0 * SUM(CASE WHEN status='churned' THEN 1 ELSE 0 END) / COUNT(*), 1) AS churn_pct
FROM customers
GROUP BY age_group
ORDER BY age_group;`,
    starter: ``,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('age')) return false;
      return lq.includes('group by') || lq.includes('case when');
    },
    explanation: `<p><strong>הטכניקה:</strong> <code>CASE WHEN</code> כדי ליצור Age Bands (קבוצות גיל) + <code>GROUP BY</code> על ה-CASE.</p>
<p><strong>איך זה עובד:</strong></p>
<ul>
<li>גיל הוא ערך רציף (16, 17, 18, ...) — לא שימושי כשלעצמו לפילוח.</li>
<li>ה-<code>CASE</code> ממיר אותו לתיבות (18-29, 30-44, 45-59, 60+) — קטגוריות שאפשר לדבר עליהן.</li>
<li><code>GROUP BY</code> על הביטוי כולו (לא רק על age) מקבץ לפי הקבוצות.</li>
</ul>
<p><strong>למה זה חשוב:</strong> זה דוגמה ל-<strong>Feature Engineering</strong> בתוך SQL — יצירת מימד חדש מתוך מימד קיים. <em>תזכור:</em> אם משתמשים ב-CASE ב-SELECT, חייבים לחזור עליו ב-GROUP BY (או להשתמש בכינוי דרך CTE).</p>`,
    insight: `<strong>הגיל משפיע מעט:</strong> קבוצת 60+ נוטשת בשיעור גבוה מעט יותר מהממוצע (~15%
    לעומת 12-13%). זה אפקט חלש — לא הגורם המרכזי, אבל שווה לזכור כשמעצבים את ההתערבות
    (לקוחות מבוגרים אולי צריכים גישת שירות שונה).`,
  },

  {
    title: '9. סגמנט הסיכון העליון',
    badge: 'הצלבה',
    question: `סוף סוף החלק המעניין: <strong>מה קורה כששני גורמים מצטברים?</strong>
    מצא את הסגמנט שמשלב <em>מסלול ישן</em> + <em>2+ פניות פתוחות</em>. מה שיעור הנטישה שם?
    זה הסגמנט שצריך לקבל את ההתערבות המיידית.`,
    hintText: `שלב את התנאים משלבים 3 ו-5. CTE עם דגלים בינאריים (<code>is_legacy</code>, <code>has_open_tickets</code>) ואז <code>GROUP BY</code> שני הדגלים. הסגמנט הקטסטרופלי יהיה כשהשניים = 1.`,
    hintCode: `WITH risk AS (
  SELECT c.customer_id, c.status,
    CASE WHEN c.plan_id IN (1, 2) THEN 1 ELSE 0 END AS is_legacy,
    (SELECT COUNT(*) FROM support_tickets t
     WHERE t.customer_id = c.customer_id
       AND t.status = 'פתוח'
       AND t.created_at >= date('2026-01-01','-90 days')) AS open_tickets
  FROM customers c
)
SELECT
  is_legacy, (open_tickets >= 2) AS has_tickets,
  COUNT(*) AS customers,
  ROUND(100.0*SUM(CASE WHEN status='churned' THEN 1 ELSE 0 END)/COUNT(*),1) AS churn_pct
FROM risk
GROUP BY is_legacy, has_tickets
ORDER BY churn_pct DESC;`,
    starter: ``,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      const hasTickets = lq.includes('support_tickets');
      const hasPlanCondition = lq.includes('plan_id') || lq.includes('plans');
      return hasTickets && hasPlanCondition;
    },
    explanation: `<p><strong>הטכניקה:</strong> חיתוך <em>אופקי</em> של שני מאפיינים — מסלול ישן <strong>וגם</strong> 2+ פניות שירות פתוחות.</p>
<p><strong>איך זה עובד:</strong></p>
<ul>
<li>CTE (<code>WITH</code>) שמחשב לכל לקוח שני דגלים: <code>is_legacy</code> (מסלול 1 או 2) ומספר הפניות הפתוחות ב-90 הימים האחרונים (תת-שאילתה מקושרת).</li>
<li><code>GROUP BY is_legacy, has_tickets</code> — מקבץ את הלקוחות ל-4 חיתוכים אפשריים של שני התנאים.</li>
<li>החישוב חושף את "סגמנט הסיכון העליון" — הלקוחות שבהם שני הסיגנלים נפגעים יחד.</li>
</ul>
<p><strong>למה זה חשוב:</strong> ב-Customer Analytics, <em>סגמנטציה של סיכון</em> היא הליבה של כל מערכת התראה (Churn Prediction). הרעיון: לא צריך לחזות נטישה לכל לקוח — מספיק לדעת מי הקבוצה ה-X% הכי בסיכון ולהציל אותם.</p>`,
    insight: `<strong>הסגמנט הקטסטרופלי:</strong> לקוחות שמשלבים <code>מסלול ישן</code> + <code>2+ פניות פתוחות</code>
    נוטשים בשיעור של ~<code>43%</code> — מעל פי 3 מהממוצע!
    הסגמנט הזה קטן יחסית (~150-200 לקוחות), אבל הוא ההזדמנות המיידית: <em>כל לקוח שמטפלים בו פה
    שווה פי 3-4 בהשפעה</em>.`,
  },

  {
    title: '10. דירוג עם Window Function',
    badge: '🔥 RANK() OVER',
    question: `כעת לשלב הבא: <strong>פונקציות חלון</strong>. דרג את המסלולים לפי שיעור הנטישה — הצג שם, מספר לקוחות, churn_pct, ו<strong>דירוג</strong>. השתמש ב-<code>RANK()</code> או <code>DENSE_RANK()</code> מעל <code>OVER (ORDER BY churn_pct DESC)</code>.
    <em>למה זה חשוב</em>: window functions מאפשרות חישובי דירוג, ממוצע, וצבירה מבלי לאבד את פירוט השורות — בניגוד ל-GROUP BY רגיל.`,
    hintText: `המבנה: ראשית CTE שמחשבת churn_pct לכל מסלול (בדיוק כמו בשלב 3), ואז <code>SELECT</code> חיצוני שמוסיף עמודה: <code>RANK() OVER (ORDER BY churn_pct DESC) AS rank</code>. שים לב — <code>OVER()</code> תמיד בא <em>אחרי</em> שם הפונקציה.`,
    hintCode: `WITH plan_stats AS (
  SELECT
    p.plan_name,
    COUNT(*) AS total_customers,
    ROUND(100.0 * SUM(CASE WHEN c.status='churned' THEN 1 ELSE 0 END) / COUNT(*), 1) AS churn_pct
  FROM customers c
  JOIN plans p USING(plan_id)
  GROUP BY p.plan_name
)
SELECT
  plan_name,
  total_customers,
  churn_pct,
  RANK()       OVER (ORDER BY churn_pct DESC) AS rank_simple,
  DENSE_RANK() OVER (ORDER BY churn_pct DESC) AS rank_dense
FROM plan_stats
ORDER BY rank_simple;`,
    starter: ``,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('rank') && !lq.includes('row_number')) return false;
      if (!lq.includes('over')) return false;
      return lq.includes('plan') || lq.includes('churn');
    },
    explanation: `<p><strong>הטכניקה:</strong> <code>RANK() OVER (ORDER BY ...)</code> — Window Function שמדרגת את כל השורות לפי ערך, בלי לצמצם אותן.</p>
<p><strong>איך זה עובד:</strong></p>
<ul>
<li>קודם CTE שמחשב <code>churn_pct</code> לכל מסלול (כמו בשלב 3).</li>
<li><code>OVER (ORDER BY churn_pct DESC)</code> — מגדיר את החלון: כל המסלולים יחד, ממוינים מהגרוע (אחוז נטישה גבוה) לטוב. כאן <em>אין</em> <code>PARTITION BY</code> כי מדרגים את כל המסלולים בקבוצה אחת.</li>
<li><code>RANK()</code> — נותן מספר דירוג, עם <em>אותו דירוג לערכים שווים</em> (1, 1, 3 במקום 1, 2, 3). <code>DENSE_RANK()</code> דומה אך בלי דילוג (1, 1, 2).</li>
</ul>
<p><strong>למה זה חשוב:</strong> Window Functions הן הסיבה ש-SQL לא נשאר ב-1990. הן מאפשרות לחשב מדדים תלויי-קונטקסט (מיקום בתוך קבוצה) <em>בלי</em> לאבד את הפירוט. אלטרנטיבות: <code>DENSE_RANK</code> (1, 1, 2) או <code>ROW_NUMBER</code> (1, 2, 3 תמיד שונים).</p>`,
    insight: `<strong>הכרת את כוח ה-Window Functions!</strong>
    <code>מסלול ותיק 10</code> ו-<code>מסלול ותיק 5</code> תופסים את שני המקומות הראשונים.
    <ul>
      <li><code>RANK()</code> — נותן אותו דירוג במקרי שוויון, אבל "מדלג" (1, 1, 3, 4...)</li>
      <li><code>DENSE_RANK()</code> — אותו דירוג בשוויון, בלי דילוג (1, 1, 2, 3...)</li>
      <li><code>ROW_NUMBER()</code> — תמיד ייחודי (1, 2, 3, 4...)</li>
    </ul>
    היתרון: קיבלת דירוג <em>בלי לאבד</em> את הפירוט של כל שורה.`,
  },

  {
    title: '11. מגמה חודשית עם LAG()',
    badge: '🔥 WINDOW · LAG',
    question: `בשלב 2 ראית את הקפיצה ב-Q1. עכשיו <strong>כמת אותה</strong>: לכל חודש, הצג את מספר הנטישות, את החודש הקודם, ואת <em>אחוז השינוי</em>.
    השתמש ב-<code>LAG()</code> — פונקציית חלון שמחזירה ערך מהשורה הקודמת.
    <em>למה זה חשוב</em>: ניתוח מגמה הוא הלחם והחמאה של BI — חודש על חודש, רבעון על רבעון, שבוע על שבוע.`,
    hintText: `<code>LAG(churns)</code> מחזיר את ערך <code>churns</code> מהשורה הקודמת (לפי ה-<code>ORDER BY</code> שבתוך <code>OVER</code>).
    אחוז שינוי: <code>(current - prev) / prev * 100</code>. שים לב — בחודש הראשון <code>LAG()</code> יחזיר <code>NULL</code>.`,
    hintCode: `WITH monthly AS (
  SELECT
    strftime('%Y-%m', churn_date) AS month,
    COUNT(*) AS churns
  FROM churn_events
  GROUP BY month
)
SELECT
  month,
  churns,
  LAG(churns) OVER (ORDER BY month) AS prev_month_churns,
  ROUND(
    100.0 * (churns - LAG(churns) OVER (ORDER BY month))
          / LAG(churns) OVER (ORDER BY month),
    1
  ) AS pct_change
FROM monthly
ORDER BY month;`,
    starter: ``,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('lag') && !lq.includes('lead')) return false;
      if (!lq.includes('over')) return false;
      return lq.includes('churn') || lq.includes('month');
    },
    explanation: `<p><strong>הטכניקה:</strong> <code>LAG()</code> Window Function — שולף ערך משורה קודמת בלי JOIN עצמי.</p>
<p><strong>איך זה עובד:</strong></p>
<ul>
<li><code>LAG(churns) OVER (ORDER BY month)</code> — לכל חודש, מביא את ה-churns של החודש הקודם.</li>
<li>השווה חודש נוכחי לחודש קודם — חישוב שינוי באחוזים.</li>
<li>בלי <code>LAG</code> היית צריך JOIN עצמי או תת-שאילתה מסובכת לכל שורה.</li>
</ul>
<p><strong>למה זה חשוב:</strong> LAG/LEAD הן הכלי לניתוח מגמות זמן (Trend Analysis). כל פעם שרואים "<em>שיעור גידול חודש-על-חודש</em>" מתחת לדוח — מתחת לכסות זה LAG. דפוס דומה: <code>FIRST_VALUE</code>, <code>LAST_VALUE</code>, <code>NTH_VALUE</code>.</p>`,
    insight: `<strong>הקפיצה זועקת מהנתונים:</strong>
    <ul>
      <li>אוקטובר → נובמבר → דצמבר 2025: מספרים יציבים, שינויים קטנים</li>
      <li>דצמבר 2025 → <code>ינואר 2026</code>: <strong>קפיצה של מאות אחוזים</strong></li>
      <li>פברואר ומרץ: רמה גבוהה חדשה</li>
    </ul>
    <code>LAG()</code> חוסך self-joins מסורבלים. במגמות זמן זה כלי חובה.`,
  },

  {
    title: '12. ניתוח אישי עם Correlated Subquery',
    badge: '🔥 SUBQUERY',
    question: `שאלה מתקדמת: <strong>לכל לקוח שנטש, כמה פניות פתוחות היו לו ב-30 הימים שלפני הנטישה שלו?</strong>
    כל נוטש קיבל תאריך נטישה שונה — אז התשובה חייבת להיות "אישית" לכל אחד. השתמש ב-<strong>correlated subquery</strong>.
    הצג את 10 הנוטשים עם הכי הרבה פניות פתוחות לפני הנטישה.`,
    hintText: `<code>Correlated subquery</code> = תת-שאילתה שמשתמשת בשורה של ה-outer query.
    המבנה: <code>SELECT c.customer_id, (SELECT COUNT(*) FROM tickets t WHERE t.customer_id = c.customer_id AND ...) AS x FROM customers c</code>.
    כאן <code>c.customer_id</code> וגם <code>c.churn_date</code> משמשים בתוך ה-subquery.`,
    hintCode: `SELECT
  c.customer_id,
  c.full_name,
  c.city,
  c.churn_date,
  (SELECT COUNT(*)
   FROM support_tickets t
   WHERE t.customer_id = c.customer_id
     AND t.status = 'פתוח'
     AND t.created_at >= date(c.churn_date, '-30 days')
     AND t.created_at < c.churn_date
  ) AS open_tickets_30d_before
FROM customers c
WHERE c.status = 'churned'
ORDER BY open_tickets_30d_before DESC, c.churn_date DESC
LIMIT 10;`,
    starter: ``,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      const selectCount = (lq.match(/select/g) || []).length;
      if (selectCount < 2) return false;
      return lq.includes('support_tickets') && (lq.includes('churned') || lq.includes('churn_date'));
    },
    explanation: `<p><strong>הטכניקה:</strong> <strong>Correlated Subquery</strong> — תת-שאילתה שמופעלת לכל שורה בנפרד, עם הקשר לשורה החיצונית.</p>
<p><strong>איך זה עובד:</strong></p>
<ul>
<li>השאילתה החיצונית עוברת על כל לקוח.</li>
<li>לכל לקוח, התת-שאילתה רצה: <code>SELECT COUNT(*) FROM support_tickets t WHERE t.customer_id = c.customer_id AND ...</code> — וסופרת את הפניות הפתוחות ב-30 הימים שלפני תאריך הנטישה <em>שלו</em>.</li>
<li>זה <em>קורלטיבי</em> כי התת-שאילתה תלויה בערך של השורה החיצונית.</li>
</ul>
<p><strong>למה זה חשוב:</strong> Correlated Subqueries הן עוצמתיות אבל <em>איטיות</em> — הן רצות פעם לכל שורה. ב-1000 שורות זה בסדר, ב-1 מיליון זה איטי. <em>אלטרנטיבה</em>: לעתים קרובות אפשר להמיר ל-JOIN + GROUP BY שרץ פעם אחת בלבד. תדע מתי להשתמש בכל אחד.</p>`,
    insight: `<strong>הכוח של Correlated Subqueries:</strong> לכל נוטש קיבלת ניתוח אישי משלו.
    הנוטשים הקיצוניים החזיקו 3-5 פניות פתוחות בחודש שלפני הנטישה — <em>סימן מוקדם שאפשר היה לתפוס</em>.
    <strong>אפליקטיבית</strong>: הניתוח הזה הוא הבסיס למודל retention proactive —
    "לקוח עם 2+ פניות פתוחות שנפתחו ב-30 הימים האחרונים = high risk → אסקלציה אוטומטית".
    כך בונים feature לדאשבורד/לאלגוריתם.`,
  },

  {
    title: '13. בנה את הניתוח הסופי',
    badge: 'סיכום והמלצות',
    isFinal: true,
    question: `הגעת לשלב האחרון. <strong>חבר את כל הניתוח</strong> במסגרת תשובה ל-CMO:
    מהי ההשערה הראשית? מה הממצאים המכריעים? אילו 3 פעולות הוא צריך לעשות השבוע?
    זה חיבור בכתב — לא SQL.`,
    hintText: `מבנה מומלץ:`,
    hintCode: `השערה (משפט אחד): העלייה ב-churn נובעת מ-...

ממצאים מרכזיים:
1. ...
2. ...
3. ...

3 פעולות מיידיות:
א. ...
ב. ...
ג. ...`,
    starter: null,
    validate: () => false,
    explanation: `<p><strong>שלב הסיכום:</strong> כאן אתה לא כותב SQL — אתה מתרגם את כל מה שגילית לתשובה עסקית.</p>
<p><strong>איך לבנות תשובה טובה:</strong></p>
<ul>
<li><strong>השערה (Hypothesis):</strong> טענה תמציתית על הסיבה השורש. דוגמה: "<em>הקפיצה ב-churn נובעת בעיקר מ-X, Y, Z</em>".</li>
<li><strong>ממצאים (Findings):</strong> 3-5 בולטים, כל אחד עם מספר ספציפי. <em>אל תכתוב "המסלולים הישנים בעייתיים"</em> — תכתוב "<em>מסלול X עם 32% churn מול 6% במסלולים החדשים</em>".</li>
<li><strong>המלצה (Recommendation):</strong> פעולה ספציפית עם מדידת השפעה. <em>אל תכתוב "לשפר את השירות"</em> — תכתוב "<em>להעביר את 1,200 לקוחות הסיכון העליון למסלול B עם הנחה של 15% — צפי הצלת churn: 4-6%</em>".</li>
</ul>
<p><strong>למה זה חשוב:</strong> ראיון אנליסט נתונים <em>אף פעם</em> לא נגמר בשאילתה — תמיד באמת העסקית. אנליסט שיודע SQL אבל לא יודע לסכם הוא מהנדס נתונים. אנליסט שיודע לסכם בלי SQL הוא יועץ. רק שילוב של שניהם הוא <strong>Data Analyst</strong>.</p>`,
  },
];
async function init() {
  try {
    setLoaderText('מאתחל SQL.js...');
    const SQL = await initSqlJs({
      locateFile: f => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${f}`
    });

    setLoaderText('מפענח את בסיס הנתונים...');
    const b64 = document.getElementById('db-init').textContent.trim();
    const compressed = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
    const dbBytes = pako.inflate(compressed);
    APP.db = new SQL.Database(dbBytes);

    setLoaderText('בודק...');
    const cust = APP.db.exec('SELECT COUNT(*) FROM customers')[0].values[0][0];
    console.log('Customers loaded:', cust);

    // Initialize step state
    for (let i = 0; i < STEPS.length; i++) {
      APP.stepState[i] = {
        complete: false,
        hasAttempted: false,
        lastQuery: '',
        lastResultCols: [],
        lastResultRows: []
      };
    }

    renderSchema();
    renderProgress();
    renderStepNav();
    setupStep(0);
    bindEvents();

    document.getElementById('loader').style.display = 'none';
    setTimeout(() => openModal('briefing-modal'), 200);
  } catch (e) {
    console.error(e);
    setLoaderText('שגיאה: ' + e.message);
  }
}

function setLoaderText(text) {
  const el = document.querySelector('.loader-text');
  if (el) el.textContent = text;
}

// ============ RENDERING ============
function renderSchema() {
  const container = document.getElementById('schema-tables');
  container.innerHTML = '';
  for (const tbl of SCHEMA) {
    const card = document.createElement('div');
    card.className = 'table-card';
    let rc = 0;
    try { rc = APP.db.exec(`SELECT COUNT(*) FROM ${tbl.name}`)[0].values[0][0]; } catch(e) {}
    card.innerHTML = `
      <div class="table-header">
        <div><span class="chevron">▶</span><span class="table-name">${tbl.name}</span></div>
        <span class="table-row-count">${rc.toLocaleString()}</span>
      </div>
      <div class="table-columns">
        ${tbl.columns.map(c => `
          <div class="column-row">
            <span class="col-name ${c.pk?'pk':''} ${c.fk?'fk':''}">${c.pk?'🔑':''}${c.fk?'🔗':''} ${c.name}</span>
            <span class="col-type">${c.type}${c.note?' · '+c.note:''}</span>
          </div>
        `).join('')}
      </div>
    `;
    card.querySelector('.table-header').onclick = () => card.classList.toggle('expanded');
    container.appendChild(card);
  }
}

function renderProgress() {
  const strip = document.getElementById('progress-strip');
  strip.innerHTML = '';
  for (let i = 0; i < STEPS.length; i++) {
    const step = document.createElement('div');
    step.className = 'progress-step';
    if (APP.stepState[i].complete) step.classList.add('complete');
    if (i === APP.currentStep) step.classList.add('active');
    step.title = STEPS[i].title;
    step.onclick = () => setupStep(i);
    strip.appendChild(step);
  }
  const completed = Object.values(APP.stepState).filter(s => s.complete).length;
  document.getElementById('progress-label').textContent = `${completed}/${STEPS.length}`;
}

function renderStepNav() {
  const list = document.getElementById('step-nav-list');
  list.innerHTML = '';
  STEPS.forEach((step, i) => {
    const item = document.createElement('div');
    item.className = 'step-nav-item';
    if (i === APP.currentStep) item.classList.add('active');
    if (APP.stepState[i].complete) item.classList.add('complete');
    item.innerHTML = `
      <div class="step-nav-num">${APP.stepState[i].complete ? '✓' : (i+1)}</div>
      <div class="step-nav-text">${step.title}</div>
    `;
    item.onclick = () => setupStep(i);
    list.appendChild(item);
  });
}

function renderHintSection(step, hasAttempted) {
  const isFinalStep = !!step.isFinal;
  // For final step, the "code" is just a template structure, always visible
  const codeBlockHtml = isFinalStep
    ? `<div class="hint-code-block"><pre>${escapeHtml(step.hintCode)}</pre></div>`
    : (hasAttempted
        ? `<div class="hint-code-block hint-code-unlocked">
             <div class="hint-code-header">
               <span class="hint-code-label">💡 SQL לדוגמה</span>
               <span class="hint-code-unlocked-tag">פתוח</span>
             </div>
             <pre>${escapeHtml(step.hintCode)}</pre>
           </div>`
        : `<div class="hint-code-block hint-code-locked">
             <div class="hint-code-locked-content">
               <div class="lock-icon">🔒</div>
               <div class="lock-title">הקוד לדוגמה נעול</div>
               <div class="lock-text">הרץ שאילתה אחת לפחות כדי לפתוח את הפתרון לדוגמה.</div>
             </div>
           </div>`);

  return `
    <button class="hint-toggle" data-hint-toggle>💡 רמז</button>
    <div class="hint-content" id="hint-content">
      <div class="hint-text">${step.hintText}</div>
      ${codeBlockHtml}
    </div>
  `;
}

function setupStep(idx) {
  if (idx < 0 || idx >= STEPS.length) return;
  APP.currentStep = idx;
  const step = STEPS[idx];
  const isFinal = !!step.isFinal;
  const state = APP.stepState[idx];

  const card = document.getElementById('step-card');
  const isComplete = state.complete;

  // CASE BANNER — same on every step
  const banner = `
    <div class="case-banner" id="case-banner">
      <div class="case-banner-info">
        <span class="case-banner-tag">CASE #01</span>
        <div class="case-banner-content">
          <div class="case-banner-title">קפיצה ב-Churn ברבעון Q1 2026</div>
          <div class="case-banner-subtitle">לחץ לצפייה בתדריך המלא ובהקשר העסקי</div>
        </div>
      </div>
      <div class="case-banner-arrow">←</div>
    </div>
  `;

  if (isFinal) {
    card.innerHTML = `
      ${banner}
      <div class="step-badge ${isComplete?'complete':''}">${isComplete?'✓ הוגש':'שלב 10 · '+step.badge}</div>
      <div class="step-title">${step.title}</div>
      <div class="step-question">${step.question}</div>
      ${renderHintSection(step, true)}

      <div class="final-form-group">
        <label class="final-form-label">1. ההשערה הראשית שלך</label>
        <div class="final-form-hint">משפט אחד: מהי הסיבה המרכזית לעלייה ב-churn?</div>
        <textarea class="final-textarea" id="final-hypothesis" placeholder="העלייה ב-churn נובעת בעיקר מ...">${escapeForTextarea(APP.finalAnswers.hypothesis)}</textarea>
      </div>

      <div class="final-form-group">
        <label class="final-form-label">2. הממצאים המכריעים</label>
        <div class="final-form-hint">3-4 ממצאים שתומכים בהשערה. כתוב את הנתונים שמצאת.</div>
        <textarea class="final-textarea" id="final-findings" style="min-height:140px;" placeholder="1. ...&#10;2. ...&#10;3. ...">${escapeForTextarea(APP.finalAnswers.findings)}</textarea>
      </div>

      <div class="final-form-group">
        <label class="final-form-label">3. שלוש פעולות מיידיות ל-CMO</label>
        <div class="final-form-hint">מה הוא צריך לעשות השבוע? צעדים אופרטיביים.</div>
        <textarea class="final-textarea" id="final-recommendation" style="min-height:140px;" placeholder="א. ...&#10;ב. ...&#10;ג. ...">${escapeForTextarea(APP.finalAnswers.recommendation)}</textarea>
      </div>

      <div class="step-nav-bar">
        <button class="btn btn-ghost btn-large" id="btn-prev">◂ שלב קודם</button>
        <button class="btn btn-success btn-large" id="btn-submit-final">📤 הגש את הניתוח</button>
      </div>
    `;
    document.getElementById('btn-prev').onclick = () => setupStep(idx - 1);
    document.getElementById('btn-submit-final').onclick = submitFinal;
  } else {
    card.innerHTML = `
      ${banner}
      <div class="step-badge ${isComplete?'complete':''}">${isComplete?'✓ הושלם':'שלב '+(idx+1)+' · '+step.badge}</div>
      <div class="step-title">${step.title}</div>
      <div class="step-question">${step.question}</div>

      ${renderHintSection(step, state.hasAttempted)}

      <div class="editor-block">
        <div class="editor-toolbar">
          <span class="toolbar-label">SQL Query</span>
          <div class="toolbar-actions">
            <button class="btn btn-ghost" id="btn-clear">נקה</button>
            <button class="btn btn-primary" id="btn-run">▶ הרץ (Ctrl+Enter)</button>
          </div>
        </div>
        <div class="editor-wrapper">
          <textarea id="sql-editor">${escapeForTextarea(state.lastQuery || step.starter || '')}</textarea>
        </div>
      </div>

      <div class="results-block">
        <div class="results-header">
          <span id="results-info">— ממתין לשאילתה</span>
          <span id="results-time"></span>
        </div>
        <div class="query-feedback" id="query-feedback">
          <span class="query-feedback-icon"></span>
          <span class="query-feedback-text"></span>
        </div>
        <div class="results-body" id="results-body">
          <div class="results-empty">לחץ "הרץ" כדי לבצע את השאילתה</div>
        </div>
      </div>

      <div class="insight-card ${isComplete?'show':''}" id="insight-card">
        <div class="insight-header">
          <div class="insight-icon">✓</div>
          <div class="insight-title">תובנה — מה גילית</div>
        </div>
        <div class="insight-text">${step.insight}</div>
      </div>

      <div class="explanation-card ${isComplete?'show':''}" id="explanation-card">
        <div class="explanation-header">
          <div class="explanation-icon">📘</div>
          <div class="explanation-title">הסבר השאילתה — איך זה עובד</div>
        </div>
        <div class="explanation-body">${step.explanation || '<em style="color:var(--tc7)">אין הסבר זמין לשלב זה.</em>'}</div>
      </div>

      <div class="step-nav-bar">
        <button class="btn btn-ghost btn-large" id="btn-prev" ${idx===0?'disabled':''}>◂ קודם</button>
        <button class="skip-link" id="btn-skip">סמן כהושלם ידנית →</button>
        <button class="btn btn-primary btn-large" id="btn-next" ${idx===STEPS.length-1?'disabled':''}>הבא ▸</button>
      </div>
    `;

    APP.editor = CodeMirror.fromTextArea(document.getElementById('sql-editor'), {
      mode: 'text/x-sql',
      theme: 'material-darker',
      lineNumbers: true,
      indentUnit: 2,
      matchBrackets: true,
      hintOptions: {
        tables: APP.schemaHints || {},
        completeSingle: false,
      },
      extraKeys: {
        'Ctrl-Enter': runQuery,
        'Cmd-Enter': runQuery,
        'Ctrl-Space': 'autocomplete',
      },
    });

    // Auto-trigger autocomplete on typing (after letters)
    APP.editor.on('inputRead', function(cm, change) {
      if (change.text[0].match(/[\w.]/) && !cm.state.completionActive) {
        CodeMirror.commands.autocomplete(cm, null, { completeSingle: false });
      }
    });

    if (state.lastResultCols.length) {
      renderResults(state.lastResultCols, state.lastResultRows, null);
    }

    document.getElementById('btn-run').onclick = runQuery;
    document.getElementById('btn-clear').onclick = () => APP.editor.setValue('');
    document.getElementById('btn-prev').onclick = () => setupStep(idx - 1);
    document.getElementById('btn-next').onclick = () => setupStep(idx + 1);
    document.getElementById('btn-skip').onclick = () => {
      APP.stepState[idx].complete = true;
      document.getElementById('insight-card').classList.add('show');
      const ec = document.getElementById('explanation-card');
      if (ec) ec.classList.add('show');
      renderProgress();
      renderStepNav();
    };
  }

  // Bind banner and hint toggle (always present)
  document.getElementById('case-banner').onclick = () => openModal('briefing-modal');
  const hintToggle = document.querySelector('[data-hint-toggle]');
  if (hintToggle) {
    hintToggle.onclick = () => {
      document.getElementById('hint-content').classList.toggle('show');
    };
  }

  renderProgress();
  renderStepNav();
  document.getElementById('sidebar').classList.remove('mobile-open');
  const _bd = document.getElementById('sidebar-backdrop');
  if (_bd) _bd.classList.remove('show');
  document.querySelector('.content-area').scrollTop = 0;
}

function escapeForTextarea(s) {
  return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ============ QUERY EXECUTION ============
function showFeedback(type, icon, text) {
  const el = document.getElementById('query-feedback');
  if (!el) return;
  el.classList.remove('correct', 'not-matched', 'error-fb');
  el.classList.add('show', type);
  el.querySelector('.query-feedback-icon').textContent = icon;
  el.querySelector('.query-feedback-text').innerHTML = text;
}

function hideFeedback() {
  const el = document.getElementById('query-feedback');
  if (el) el.classList.remove('show');
}

function runQuery() {
  if (!APP.editor) return;
  const sql = APP.editor.getValue().trim();
  if (!sql) return;

  const idx = APP.currentStep;
  const start = performance.now();

  try {
    const result = APP.db.exec(sql);
    const elapsed = (performance.now() - start).toFixed(1);

    let cols = [], rows = [];
    if (result.length) {
      cols = result[0].columns;
      rows = result[0].values;
    }

    const wasAttempted = APP.stepState[idx].hasAttempted;
    APP.stepState[idx].lastQuery = sql;
    APP.stepState[idx].lastResultCols = cols;
    APP.stepState[idx].lastResultRows = rows;
    APP.stepState[idx].hasAttempted = true;

    renderResults(cols, rows, elapsed);

    if (!wasAttempted) {
      unlockHintCode(idx);
    }

    // Validate + provide feedback
    const step = STEPS[idx];
    const wasComplete = APP.stepState[idx].complete;
    if (step.validate) {
      let passed = false;
      try { passed = step.validate(sql, cols, rows); } catch(e) { console.warn('Validation error:', e); }

      if (passed) {
        APP.stepState[idx].complete = true;
        const insight = document.getElementById('insight-card');
        if (insight) insight.classList.add('show');
        const explanation = document.getElementById('explanation-card');
        if (explanation) explanation.classList.add('show');
        renderProgress();
        renderStepNav();
        const badge = document.querySelector('.step-badge');
        if (badge) {
          badge.classList.add('complete');
          badge.textContent = '✓ הושלם';
        }
        showFeedback('correct', '✓',
          wasComplete
            ? '<strong>נכון שוב!</strong> השאילתה תואמת את הדפוס. גם הפעם הצלחת.'
            : '<strong>נכון!</strong> זיהית את הדפוס הנכון. התובנה נחשפה למטה. אפשר לעבור לשלב הבא.'
        );
      } else {
        showFeedback('not-matched', '🔄',
          wasComplete
            ? '<strong>השאילתה לא תואמת את הדפוס הצפוי לשלב הזה</strong> — אבל כבר השלמת את השלב, אז אין בעיה.'
            : '<strong>השאילתה רצה, אבל לא בדיוק מה שחיפשנו</strong> — נסה גישה אחרת, או בדוק את הרמז (הקוד נפתח לך עכשיו).'
        );
      }
    }
  } catch (e) {
    const wasAttempted = APP.stepState[idx].hasAttempted;
    APP.stepState[idx].hasAttempted = true;
    if (!wasAttempted) unlockHintCode(idx);

    document.getElementById('results-body').innerHTML =
      `<div class="results-error">SQL Error: ${escapeHtml(e.message)}</div>`;
    document.getElementById('results-info').innerHTML = '<span style="color:var(--tc30)">שגיאה</span>';
    document.getElementById('results-time').textContent = '';

    showFeedback('error-fb', '❌',
      `<strong>שגיאת SQL בשאילתה</strong> — תקן את התחביר ונסה שוב. (פרטי השגיאה למטה)`
    );
  }
}

function unlockHintCode(idx) {
  const step = STEPS[idx];
  const hintContent = document.getElementById('hint-content');
  if (!hintContent) return;

  // Find the locked block and replace it with the unlocked version
  const lockedBlock = hintContent.querySelector('.hint-code-locked');
  if (!lockedBlock) return;

  const wasOpen = hintContent.classList.contains('show');
  const newBlock = document.createElement('div');
  newBlock.className = 'hint-code-block hint-code-unlocked hint-code-just-unlocked';
  newBlock.innerHTML = `
    <div class="hint-code-header">
      <span class="hint-code-label">💡 SQL לדוגמה</span>
      <span class="hint-code-unlocked-tag">✓ פתוח</span>
    </div>
    <pre>${escapeHtml(step.hintCode)}</pre>
  `;
  lockedBlock.replaceWith(newBlock);

  // If the hint panel was open, animate to scroll to the code
  if (wasOpen) {
    setTimeout(() => newBlock.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
  }
}

function renderResults(cols, rows, elapsed) {
  const body = document.getElementById('results-body');
  const info = document.getElementById('results-info');
  const timeEl = document.getElementById('results-time');

  if (!cols.length) {
    body.innerHTML = '<div class="results-empty">השאילתה רצה בהצלחה — אין תוצאות</div>';
    info.innerHTML = '<strong>OK</strong> · 0 שורות';
    if (timeEl && elapsed) timeEl.textContent = `${elapsed}ms`;
    autoScrollToResults();
    return;
  }

  let html = '<table class="results-table"><thead><tr>';
  for (const c of cols) html += `<th>${escapeHtml(c)}</th>`;
  html += '</tr></thead><tbody>';
  for (const row of rows.slice(0, 500)) {
    html += '<tr>';
    for (const cell of row) {
      const isHebrew = typeof cell === 'string' && /[\u0590-\u05FF]/.test(cell);
      html += `<td class="${isHebrew?'he':''}">${cell===null?'<span style="color:var(--tc7)">NULL</span>':escapeHtml(String(cell))}</td>`;
    }
    html += '</tr>';
  }
  html += '</tbody></table>';
  body.innerHTML = html;

  const moreNote = rows.length > 500 ? ` (מציג 500/${rows.length.toLocaleString()})` : '';
  info.innerHTML = `<strong>OK</strong> · ${rows.length.toLocaleString()} שורות${moreNote}`;
  if (timeEl && elapsed) timeEl.textContent = `${elapsed}ms`;
  autoScrollToResults();
}

// Auto-scroll to results on mobile after running a query
function autoScrollToResults() {
  if (window.innerWidth <= 768) {
    setTimeout(() => {
      const resultsBlock = document.querySelector('.results-block');
      if (resultsBlock) {
        resultsBlock.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 150);
  }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

// ============ DATABASE VIEWER ============
function openDatabaseViewer() {
  APP.dbViewer.rowsToShow = 20;
  renderDatabaseViewer();
  openModal('database-modal');
}

function renderDatabaseViewer() {
  renderDbTablesList();
  renderDbTableView();
}

function renderDbTablesList() {
  const list = document.getElementById('db-tables-list');
  list.innerHTML = '';
  for (const tbl of SCHEMA) {
    let rc = 0;
    try { rc = APP.db.exec(`SELECT COUNT(*) FROM ${tbl.name}`)[0].values[0][0]; } catch(e) {}
    const item = document.createElement('div');
    item.className = 'db-table-item' + (APP.dbViewer.currentTable === tbl.name ? ' active' : '');
    item.innerHTML = `
      <span class="db-table-item-name">${tbl.name}</span>
      <span class="db-table-item-count">${rc.toLocaleString()}</span>
    `;
    item.onclick = () => {
      APP.dbViewer.currentTable = tbl.name;
      APP.dbViewer.rowsToShow = 20;
      renderDatabaseViewer();
    };
    list.appendChild(item);
  }
}

function renderDbTableView() {
  const view = document.getElementById('db-table-view');
  const tblName = APP.dbViewer.currentTable;
  const tbl = SCHEMA.find(t => t.name === tblName);
  if (!tbl) { view.innerHTML = ''; return; }

  let rc = 0;
  try { rc = APP.db.exec(`SELECT COUNT(*) FROM ${tblName}`)[0].values[0][0]; } catch(e) {}

  const colCount = tbl.columns.length;
  const limit = APP.dbViewer.rowsToShow;

  // Fetch sample rows
  let cols = [], rows = [];
  try {
    const result = APP.db.exec(`SELECT * FROM ${tblName} LIMIT ${limit}`);
    if (result.length) {
      cols = result[0].columns;
      rows = result[0].values;
    }
  } catch(e) { console.error(e); }

  // Schema rows
  const schemaRows = tbl.columns.map(c => {
    const tag = c.pk ? '🔑 PK' : c.fk ? '🔗 FK → ' + c.fk : '';
    const cls = c.pk ? 'pk' : c.fk ? 'fk' : '';
    return `
      <tr>
        <td><span class="db-schema-col-name ${cls}">${c.name}</span></td>
        <td><span class="db-schema-col-type">${c.type}</span></td>
        <td><span class="db-schema-col-note">${tag}${c.note ? (tag?' · ':'') + c.note : ''}</span></td>
      </tr>
    `;
  }).join('');

  // Data table
  let dataHtml;
  if (rows.length) {
    let h = '<table><thead><tr>';
    for (const c of cols) h += `<th>${escapeHtml(c)}</th>`;
    h += '</tr></thead><tbody>';
    for (const row of rows) {
      h += '<tr>';
      for (const cell of row) {
        const isHebrew = typeof cell === 'string' && /[\u0590-\u05FF]/.test(cell);
        h += `<td class="${isHebrew?'he':''}">${cell===null?'<span style="color:var(--tc7)">NULL</span>':escapeHtml(String(cell))}</td>`;
      }
      h += '</tr>';
    }
    h += '</tbody></table>';
    dataHtml = h;
  } else {
    dataHtml = '<div style="padding:24px;text-align:center;color:var(--tc7);">אין שורות להציג</div>';
  }

  view.innerHTML = `
    <div class="db-view-header">
      <div class="db-view-name">${tblName}</div>
      <div class="db-view-meta">
        <span><strong>${rc.toLocaleString()}</strong> שורות</span>
        <span><strong>${colCount}</strong> עמודות</span>
      </div>
    </div>

    <div class="db-view-section-title">
      <span>📋 Schema · עמודות</span>
    </div>
    <table class="db-schema-table">
      <thead>
        <tr><th>שם עמודה</th><th>סוג</th><th>מאפיינים</th></tr>
      </thead>
      <tbody>
        ${schemaRows}
      </tbody>
    </table>

    <div class="db-view-section-title">
      <span>📊 תצוגת נתונים · ${rows.length} שורות ראשונות</span>
      <div class="db-data-controls">
        <button data-rows="20" class="${limit===20?'active':''}">20</button>
        <button data-rows="50" class="${limit===50?'active':''}">50</button>
        <button data-rows="200" class="${limit===200?'active':''}">200</button>
      </div>
    </div>
    <div class="db-data-wrap">
      <div class="db-data-scroll">
        ${dataHtml}
      </div>
    </div>
  `;

  view.querySelectorAll('.db-data-controls button').forEach(btn => {
    btn.onclick = () => {
      APP.dbViewer.rowsToShow = parseInt(btn.getAttribute('data-rows'));
      renderDbTableView();
    };
  });
}

// ============ FINAL SUBMISSION ============
function submitFinal() {
  const hyp = document.getElementById('final-hypothesis').value.trim();
  const fnd = document.getElementById('final-findings').value.trim();
  const rec = document.getElementById('final-recommendation').value.trim();

  if (!hyp || !fnd || !rec) {
    alert('מלא את כל השדות לפני ההגשה');
    return;
  }

  APP.finalAnswers = { hypothesis: hyp, findings: fnd, recommendation: rec };
  APP.stepState[STEPS.length - 1].complete = true;

  const fullText = [hyp, fnd, rec].join(' ').toLowerCase();
  const allQueries = Object.values(APP.stepState).map(s => s.lastQuery).join(' ').toLowerCase();

  const criteria = [
    {
      title: 'זיהוי המסלולים הישנים כגורם מרכזי',
      detail: 'המסלולים מסלול ותיק 5 / מסלול ותיק 10 הם המקור לרוב הנטישה',
      keywords: ['מסלול ותיק 5', 'מסלול ותיק 10', 'מסלול', 'ישן', 'legacy'],
      weight: 25,
    },
    {
      title: 'זיהוי השפעת פניות שירות פתוחות',
      detail: 'פניות פתוחות מנבאות נטישה (פי 2)',
      keywords: ['פני', 'ticket', 'שירות', 'support', 'פתוח'],
      weight: 20,
    },
    {
      title: 'זיהוי דפוסי overage',
      detail: 'חיובי overage חוזרים גורמים לנטישה',
      keywords: ['overage', 'חיוב', 'חשבונית', 'גלישה', 'bill'],
      weight: 15,
    },
    {
      title: 'הצלבת גורמים (סגמנט בסיכון)',
      detail: 'זיהוי שגורמים מצטברים מייצרים סיכון קיצוני',
      keywords: ['סגמנט', 'משלב', 'שילוב', 'יחד', 'גם', 'מצטבר'],
      weight: 10,
    },
    {
      title: 'המלצה אופרטיבית מיידית',
      detail: 'יש המלצה ספציפית וברורה לפעולה השבוע',
      keywords: ['שדרוג', 'הצעה', 'retention', 'התקש', 'מבצע', 'הצעת', 'אסקלציה', 'sla', 'פנה', 'צוות'],
      weight: 15,
    },
    {
      title: 'ניתוח מבוסס נתונים (לא הרגשה)',
      detail: 'יש מספרים, אחוזים, ושימוש בשאילתות',
      keywords: ['%', 'אחוז', '32', '30', '22', '18', '50', '55', '43', 'פי'],
      weight: 15,
    },
  ];

  const results = [];
  let total = 0;
  for (const c of criteria) {
    const matches = c.keywords.filter(k => fullText.includes(k.toLowerCase()) || allQueries.includes(k.toLowerCase())).length;
    let level = 'miss', pts = 0;
    if (matches >= 2) { level = 'hit'; pts = c.weight; }
    else if (matches === 1) { level = 'partial'; pts = Math.round(c.weight * 0.5); }
    total += pts;
    results.push({ ...c, level, pts });
  }

  const completedSteps = Object.values(APP.stepState).filter(s => s.complete).length;
  total = Math.min(100, total);
  showEval(total, results, completedSteps);
}

function showEval(score, results, completedSteps) {
  const body = document.getElementById('eval-body');
  let label = '🔴 התחלה — חזור לדאטה';
  if (score >= 85) label = '🏆 ניתוח מעולה — מוכן להציג ל-CMO';
  else if (score >= 70) label = '👍 ניתוח טוב — חסרים כמה דגשים';
  else if (score >= 50) label = '🟡 חלקי — דרושה חקירה עמוקה יותר';

  let html = `
    <div class="eval-score">
      <div class="eval-score-num">${score}<span style="font-size:24px;color:var(--tc7);">/100</span></div>
      <div class="eval-score-label">${label}</div>
    </div>

    <div class="eval-summary-grid">
      <div class="eval-cell"><div class="eval-cell-num">${completedSteps}/${STEPS.length}</div><div class="eval-cell-label">שלבים</div></div>
      <div class="eval-cell"><div class="eval-cell-num">${results.filter(r=>r.level==='hit').length}</div><div class="eval-cell-label">קריטריונים מלאים</div></div>
      <div class="eval-cell"><div class="eval-cell-num">${results.filter(r=>r.level==='partial').length}</div><div class="eval-cell-label">חלקיים</div></div>
    </div>

    <div class="eval-criteria">
  `;
  for (const r of results) {
    const icon = r.level==='hit' ? '✓' : r.level==='partial' ? '◐' : '✗';
    html += `
      <div class="eval-criterion ${r.level}">
        <div class="eval-icon ${r.level}">${icon}</div>
        <div class="eval-criterion-body">
          <div class="eval-criterion-title">${r.title} <span style="color:var(--tc7);font-weight:400;">(${r.pts}/${r.weight})</span></div>
          <div class="eval-criterion-detail">${r.detail}</div>
        </div>
      </div>
    `;
  }
  html += '</div>';

  html += `
    <div class="ground-truth">
      <div class="ground-truth-title">⌬ הניתוח המלא שהיינו מצפים לו</div>
      <p><strong>השערה:</strong> העלייה ב-Churn נובעת מהצטברות שלושה גורמים, חזקים יותר במסלולים הישנים:</p>
      <ul>
        <li><strong>מסלולים ישנים</strong> (<code>מסלול ותיק 5</code>, <code>מסלול ותיק 10</code>) — נטישה ~30% מול ~6% במסלולים החדשים. רק 25% מהבסיס, אבל 60% מהנוטשים.</li>
        <li><strong>חוויית שירות</strong> — לקוחות עם 2+ פניות פתוחות נוטשים ב-~22% (פי 2 מהבסיס).</li>
        <li><strong>חיובי overage</strong> חוזרים (3+ חודשים) — ~18% נטישה. במיוחד במסלולים הישנים עם גבולות דאטה נמוכים.</li>
      </ul>
      <p style="margin-top:12px;"><strong>סגמנט קריטי:</strong> השילוב של מסלול ישן + פניות פתוחות = ~43% נטישה. צריך טיפול מיידי.</p>
      <p style="margin-top:12px;"><strong>3 פעולות מיידיות:</strong></p>
      <ul>
        <li>צוות retention להתקשר השבוע ל-150-200 הלקוחות בסגמנט הקריטי, להציע מעבר ל-<code>מסלול ללא הגבלה</code> במבצע.</li>
        <li>קמפיין שדרוג מסלול לכל 1,400+ הלקוחות הפעילים במסלולים הישנים.</li>
        <li>SLA חדש: כל פניה פתוחה מעל 7 ימים מקבלת אסקלציה אוטומטית למנהל.</li>
      </ul>
    </div>
  `;

  body.innerHTML = html;
  closeAllModals();
  openModal('eval-modal');
}

// ============ MODALS ============
function openModal(id) { document.getElementById(id).classList.add('active'); }
function closeAllModals() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
}

// ============ EVENTS ============
function bindEvents() {
  document.getElementById('btn-briefing').onclick = () => openModal('briefing-modal');
  document.getElementById('btn-database').onclick = openDatabaseViewer;
  document.getElementById('btn-back-start').onclick = () => {
    setupStep(0);
    openModal('briefing-modal');
  };
  document.getElementById('btn-reset').onclick = () => {
    if (confirm('לאפס את החקירה? כל ההתקדמות תימחק.')) {
      for (const i in APP.stepState) {
        APP.stepState[i] = { complete: false, hasAttempted: false, lastQuery: '', lastResultCols: [], lastResultRows: [] };
      }
      APP.finalAnswers = { hypothesis: '', findings: '', recommendation: '' };
      setupStep(0);
    }
  };
  document.getElementById('btn-restart').onclick = () => {
    closeAllModals();
    document.getElementById('btn-reset').click();
  };
  document.getElementById('mobile-menu-btn').onclick = () => {
    const sb = document.getElementById('sidebar');
    const bd = document.getElementById('sidebar-backdrop');
    sb.classList.toggle('mobile-open');
    if (bd) bd.classList.toggle('show');
  };
  const backdrop = document.getElementById('sidebar-backdrop');
  if (backdrop) {
    backdrop.onclick = () => {
      document.getElementById('sidebar').classList.remove('mobile-open');
      backdrop.classList.remove('show');
    };
  }
  document.querySelectorAll('[data-close-modal]').forEach(b => b.onclick = closeAllModals);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAllModals(); });
  document.querySelectorAll('.modal-overlay').forEach(o => {
    o.onclick = (e) => { if (e.target === o) closeAllModals(); };
  });
}

window.addEventListener('DOMContentLoaded', init);

