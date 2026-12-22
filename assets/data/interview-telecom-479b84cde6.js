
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
      { name: 'status', type: 'TEXT', note: "Open / Closed" },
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
    title: '1. Problem size',
    badge: 'General picture',
    question: `First, let's understand the scale of the problem. <strong>How many customers does the company have in total</strong>, and how many of them churned? <strong>What's the overall churn rate</strong>? The CMO said 12-13% — make sure you see the same figure in the data.`,
    hintText: `Start with a simple query on the <code>customers</code> table. Use <code>COUNT</code> and <code>CASE WHEN</code> or <code>SUM</code> to calculate the percentage of churned customers.`,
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
    explanation: `<p><strong>The technique:</strong> combining <code>COUNT(*)</code> with <code>SUM(CASE WHEN ...)</code> lets you compute a total and a conditional measure in a single scan of the table.</p>\n<p><strong>How it works:</strong></p>\n<ul>\n<li><code>COUNT(*)</code> — counts all rows (all customers).</li>\n<li><code>SUM(CASE WHEN status = 'churned' THEN 1 ELSE 0 END)</code> — counts only the churned. The CASE returns 1 for every customer who meets the condition and 0 for the rest, and the SUM adds them up.</li>\n<li><code>ROUND(100.0 * churned / total, 1)</code> - percentage calculation. <em>Note the 100.0</em>: using a decimal forces exact division in SQLite, otherwise you'll get zero.</li>\n</ul>\n<p><strong>Why this matters:</strong> this is the classic pattern for computing conditional metrics — instead of a double query (once for the total, once for the filtered value), it's all in a single scan. On 50 million rows, that's the difference between seconds and minutes.</p>`,
    insight: `<strong>Scoping the problem:</strong> out of 6,000 customers, about <code>764</code> churned (~<code>12.7%</code>).\n    That is indeed 4x the historical churn rate of 3%. But that is just the start — now we need to understand <em>when</em>, <em>who</em>, and <em>why</em>.`,
  },

  {
    title: '2. When did the jump happen?',
    badge: 'time slice',
    question: `The CMO said Q1 2026 was the problematic quarter. <strong>Prove it</strong>: show churn by month or by quarter. Did the jump actually happen in Q1, or was it a gradual trend?`,
    hintText: `Use the <code>churn_events</code> table and pass <code>churn_date</code> through <code>strftime</code> to group by month or quarter. Note the format: <code>'%Y-%m'</code>.`,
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
    explanation: `<p><strong>The technique:</strong> <code>strftime('%Y-%m', date)</code> + <code>GROUP BY</code> — aggregating a time series by month.</p>\n<p><strong>How it works:</strong></p>\n<ul>\n<li><code>strftime('%Y-%m', churn_date)</code> converts a full date (2026-01-15) to a month string (<code>2026-01</code>).</li>\n<li>The <code>GROUP BY</code> on this string groups all the churn from the same month into one group.</li>\n<li><code>ORDER BY month</code> sorts chronologically — the YYYY-MM format sorts correctly alphabetically too (that's the magic of ISO 8601).</li>\n</ul>\n<p><strong>Why this matters:</strong> <code>strftime</code> in SQLite (<code>DATE_FORMAT</code> in MySQL, <code>TO_CHAR</code> in Postgres) is the central tool for aggregating by period. <em>Every</em> time-series analysis starts here.</p>`,
    insight: `<strong>The spike really is concentrated in Q1 2026:</strong> about <code>85%</code> of the churn happened in January-March 2026.\n    In prior months there were 10-15 cancellations per month; in January-March that jumped to 200+ per month.\n    This means <em>something changed</em> in the customer environment during this period.`,
  },

  {
    title: '3. Which tracks suffer?',
    badge: 'Breakdown by track',
    question: `Now let's segment: <strong>which tracks</strong> suffer from the highest churn? Calculate the churn rate for each track. Are there any outlier tracks?`,
    hintText: `<code>JOIN</code> between <code>customers</code> and <code>plans</code>, then <code>GROUP BY plan_name</code> with a percentage calculation like in step 1. Finally — <code>ORDER BY churn_pct DESC</code>.`,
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
        return JSON.stringify(rows).includes('track');
      }
      return false;
    },
    explanation: `<p><strong>The technique:</strong> a <code>JOIN</code> between two tables + <code>GROUP BY</code> + a conditional percentage calculation.</p>\n<p><strong>How it works:</strong></p>\n<ul>\n<li><code>JOIN plans ON customers.plan_id = plans.plan_id</code> — connects every customer to their plan via a foreign key.</li>\n<li><code>GROUP BY plan_name</code> — groups all customers by their plan.</li>\n<li>Within each group — the total number of customers, the number of churned customers, and the churn percentage by track.</li>\n</ul>\n<p><strong>Why this matters:</strong> The first look at the global numbers (12.7%) hides the real story — <em>some tracks suffer far more than others</em>. <code>GROUP BY</code> is the tool that exposes heterogeneity. This is the "segmentation" pattern needed in almost every business analysis.</p>`,
    insight: `<strong>The two old tracks are the main source of the problem:</strong>\n    <ul>\n      <li><code>Legacy track 10</code>: <strong>~32% churn</strong></li>\n      <li><code>Legacy track 5</code>: <strong>~30% churn</strong></li>\n      <li>All the new tracks: <strong>4-8% churn</strong> only</li>\n    </ul>\n    The gap is huge. The old tracks make up only ~25% of the base but account for ~60% of churners.`,
  },

  {
    title: '4. What\'s special about the old tracks?',
    badge: 'diagnosis',
    question: `Great — but why do they churn? Let's look at the tracks themselves. <strong>What distinguishes</strong> <code>Legacy Track 5</code> and <code>Legacy Track 10</code> from the new tracks? Price? Amount of data? Launch date?`,
    hintText: `A simple query on <code>plans</code> that shows all the attributes. Pay special attention to <code>monthly_price</code>, <code>data_gb</code>, and <code>launched_date</code>. You can also calculate price per GB.`,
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
    explanation: `<p><strong>The technique:</strong> comparing two segments (old plans vs. new plans) using <code>CASE</code> inside an aggregation.</p>\n<p><strong>How it works:</strong></p>\n<ul>\n<li>The <code>CASE WHEN launched_date &lt; '2023-01-01'</code> creates two "buckets" (groups) — old versus new.</li>\n<li>The <code>GROUP BY</code> on this expression groups the routes into just two groups.</li>\n<li>Summary measures: average price, churn rate statistics, and Data GB.</li>\n</ul>\n<p><strong>Why this matters:</strong> this is the <strong>Bucketing/Binning</strong> pattern — turning a continuous value (a date) into a small number of meaningful categories (old/new). This is a critical tool in comparative analysis. Without this grouping you'd only see the overall average and wouldn't see that there are gaps.</p>`,
    insight: `<strong>The old tracks are more expensive and offer less:</strong>\n    <ul>\n      <li><code>Legacy Plan 5</code> (2018): 129 ₪ for <strong>5GB only</strong> = 25.8 ₪/GB</li>\n      <li><code>Veteran Plan 10</code> (2019): ₪99 for <strong>10GB</strong> = ₪9.9/GB</li>\n      <li><code>Plan 20</code> (2022): 69 ₪ for 20GB = <strong>3.45 ₪/GB</strong> — 7x more cost-effective than old Plan 5!</li>\n    </ul>\n    Customers on the old plans <em>pay more and get less</em>. Every quick glance at a competitor's price list — and they make a decision.`,
  },

  {
    title: '5. Service impact',
    badge: 'second factor',
    question: `An expensive plan is only part of the picture. <strong>Do open service tickets</strong> predict churn? Compare the churn rate between customers with open tickets in the last 90 days and customers without.`,
    hintText: `Step 1: for each customer, count how many open tickets they have in the last 90 days. Step 2: <code>JOIN</code> back to <code>customers</code> and compare the churn rate. You can use <code>WITH</code> (CTE) to organize the logic.`,
    hintCode: `WITH open_recent AS (\n  SELECT customer_id, COUNT(*) AS open_cnt\n  FROM support_tickets\n  WHERE status = 'open'\n    AND created_at >= date('2026-01-01', '-90 days')\n  GROUP BY customer_id\n)\nSELECT\n  CASE WHEN COALESCE(o.open_cnt, 0) >= 2 THEN '2+ open tickets' ELSE '0-1 tickets' END AS bucket,\n  COUNT(*) AS customers,\n  ROUND(100.0 * SUM(CASE WHEN c.status='churned' THEN 1 ELSE 0 END) / COUNT(*), 1) AS churn_pct\nFROM customers c\nLEFT JOIN open_recent o ON c.customer_id = o.customer_id\nGROUP BY bucket;`,
    starter: ``,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('support_tickets')) return false;
      if (!lq.includes('customers')) return false;
      return lq.includes('open') || lq.includes("'open'") || lq.includes('group by');
    },
    explanation: `<p><strong>The technique:</strong> <code>LEFT JOIN</code> + <code>COUNT</code> + <code>GROUP BY</code> to map service interactions for each customer.</p>\n<p><strong>How it works:</strong></p>\n<ul>\n<li><code>LEFT JOIN</code> — keeps <em>all</em> customers, including those who never opened a support ticket (they'll get NULL).</li>\n<li><code>COUNT(t.ticket_id)</code> — counts only actual tickets (NULL is ignored), so a customer with no tickets gets 0.</li>\n<li>The <code>GROUP BY</code> on customer status reveals the correlation between number of tickets and churn.</li>\n</ul>\n<p><strong>Why this matters:</strong> the difference between <code>INNER JOIN</code> and <code>LEFT JOIN</code> is critical: with INNER you would lose all the customers who didn't open a card, and get a biased picture. <em>Always ask yourself</em>: "do I want to lose the NULLs or include them?"</p>`,
    insight: `<strong>Strong, clear relationship:</strong> customers with <code>2+ open tickets</code> in the last 90 days\n    churn at a rate of ~<code>22%</code>, versus ~<code>11%</code> for the rest of the base. <em>2x the risk</em>.\n    When a ticket isn't resolved, the customer loses trust. This is an independent factor that adds to the problem of the old plans.`,
  },

  {
    title: '6. Browsing patterns and overage',
    badge: 'Third factor',
    question: `Now <strong>overage charges</strong>. Customers who repeatedly pay far more than the base price — do they churn more? Count how many months each customer was charged more than 50% above the base price.`,
    hintText: `<code>JOIN</code> <code>usage_monthly</code>, <code>customers</code>, and <code>plans</code> to compare <code>overage_charges</code> against <code>monthly_price</code>. You can use a CTE to count overage months per customer, then cross-reference against churn.`,
    hintCode: `WITH overage AS (\n  SELECT u.customer_id,\n         SUM(CASE WHEN u.overage_charges > 0.5 * p.monthly_price THEN 1 ELSE 0 END) AS over_months\n  FROM usage_monthly u\n  JOIN customers c USING(customer_id)\n  JOIN plans p USING(plan_id)\n  GROUP BY u.customer_id\n)\nSELECT\n  CASE WHEN over_months >= 3 THEN '3+ months overage' ELSE 'less' END AS bucket,\n  COUNT(*) AS customers,\n  ROUND(100.0 * SUM(CASE WHEN c.status='churned' THEN 1 ELSE 0 END) / COUNT(*), 1) AS churn_pct\nFROM overage o\nJOIN customers c USING(customer_id)\nGROUP BY bucket;`,
    starter: ``,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('usage_monthly')) return false;
      return lq.includes('overage') || lq.includes('bill_amount');
    },
    explanation: `<p><strong>The technique:</strong> a CTE that crosses <code>usage_monthly</code> with <code>customers</code> and <code>plans</code>, counts months of overage per customer, and then crosses it against churn.</p>\n<p><strong>How it works:</strong></p>\n<ul>\n<li><code>JOIN</code> between <code>usage_monthly</code>, <code>customers</code> and <code>plans</code> — lets you compare each month's <code>overage_charges</code> against the <code>monthly_price</code> of the plan.</li>\n<li><code>SUM(CASE WHEN overage_charges &gt; 0.5 * monthly_price THEN 1 ELSE 0 END)</code> - counts, for each customer, how many months they were charged more than 50% above the base.</li>\n<li>The outer <code>CASE</code> splits into groups (3+ overage months vs. fewer), and <code>GROUP BY</code> compares the churn rate between them.</li>\n</ul>\n<p><strong>Why this matters:</strong> you succeeded in calculating a business metric that doesn't exist as a single column — it's created by cross-referencing sources and conditional counting. <em>This is the core of a data analyst's job</em>: not just reading data, but assembling new insights from it.</p>`,
    insight: `<strong>This is also a real factor:</strong> customers with <code>3+ overage months</code> (billed over 50%\n    above their base) churn at ~<code>18%</code> versus <code>~11%</code> for the rest. The surprising charge every month wears the customer down.\n    <em>Note</em>: this is tied to the older plans — they have the lower limits, so they incur overage more.`,
  },

  {
    title: '7. Geographic analysis',
    badge: 'where',
    question: `<strong>Is there a specific city with a problem?</strong> Maybe a local competitor or a coverage issue? Segment churn by city and look for outliers.`,
    hintText: `<code>GROUP BY city</code> with a churn rate calculation. Filter only cities with enough customers (at least 100) using <code>HAVING</code> — otherwise small cities will give you misleading percentages.`,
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
    explanation: `<p><strong>The technique:</strong> <code>GROUP BY city</code> + filtering with <code>HAVING</code> + sorting by churn percentage.</p>\n<p><strong>How it works:</strong></p>\n<ul>\n<li>One group per city with its own calculations.</li>\n<li><code>HAVING COUNT(*) &gt;= 100</code> — filters out cities too small to learn from (unstable statistics).</li>\n<li><code>ORDER BY churn_pct DESC</code> — worst first.</li>\n</ul>\n<p><strong>Why this matters:</strong> <code>HAVING</code> is different from <code>WHERE</code>: <em>WHERE</em> filters <em>before</em> aggregation, <em>HAVING</em> filters <em>after</em>. Here we need HAVING because we want to filter by <em>COUNT</em> — a value that doesn't exist before aggregation. This pattern shows up in almost every geographic or demographic analysis.</p>`,
    insight: `<strong>Haifa stands out on the high side:</strong> a churn rate of ~<code>17-18%</code> versus an average of 12-13%\n    in the other cities. The gap is smaller than the previous effects, but significant.\n    This <em>may</em> point to a local competitor’s campaign or a network issue. Worth checking with the operations team.`,
  },

  {
    title: '8. Demographic segmentation',
    badge: 'who',
    question: `<strong>Does age affect churn?</strong> Split customers into age groups and check. Note that age isn't always the cause — sometimes it's just correlated (correlation, not causation).`,
    hintText: `Use <code>CASE WHEN</code> to split <code>age</code> into groups (for example 18-29, 30-44, 45-59, 60+) and then <code>GROUP BY</code> on the new group.`,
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
    explanation: `<p><strong>The technique:</strong> <code>CASE WHEN</code> to create Age Bands + <code>GROUP BY</code> on the CASE.</p>\n<p><strong>How it works:</strong></p>\n<ul>\n<li>Age is a continuous value (16, 17, 18, ...) — not useful on its own for segmentation.</li>\n<li>The <code>CASE</code> converts it into buckets (18-29, 30-44, 45-59, 60+) — categories you can talk about.</li>\n<li><code>GROUP BY</code> on the whole expression (not just age) groups by the buckets.</li>\n</ul>\n<p><strong>Why this matters:</strong> this is an example of <strong>Feature Engineering</strong> within SQL — creating a new dimension from an existing one. <em>Remember:</em> if you use CASE in the SELECT, you must repeat it in the GROUP BY (or use an alias via a CTE).</p>`,
    insight: `<strong>Age has a small effect:</strong> the 60+ group churns at a slightly higher rate than average (~15%\n    versus 12-13%). This is a weak effect — not the main driver, but worth remembering when designing the intervention\n    (older customers may need a different service approach).`,
  },

  {
    title: '9. The top risk segment',
    badge: 'cross-reference',
    question: `Finally, the interesting part: <strong>what happens when two factors accumulate?</strong>\n    Find the segment that combines an <em>old plan</em> + <em>2+ open tickets</em>. What's the churn rate there?\n    This is the segment that needs the immediate intervention.`,
    hintText: `Combine the conditions from steps 3 and 5. A CTE with binary flags (<code>is_legacy</code>, <code>has_open_tickets</code>) and then <code>GROUP BY</code> both flags. The catastrophic segment will be when both = 1.`,
    hintCode: `WITH risk AS (\n  SELECT c.customer_id, c.status,\n    CASE WHEN c.plan_id IN (1, 2) THEN 1 ELSE 0 END AS is_legacy,\n    (SELECT COUNT(*) FROM support_tickets t\n     WHERE t.customer_id = c.customer_id\n       AND t.status = 'open'\n       AND t.created_at >= date('2026-01-01','-90 days')) AS open_tickets\n  FROM customers c\n)\nSELECT\n  is_legacy, (open_tickets >= 2) AS has_tickets,\n  COUNT(*) AS customers,\n  ROUND(100.0*SUM(CASE WHEN status='churned' THEN 1 ELSE 0 END)/COUNT(*),1) AS churn_pct\nFROM risk\nGROUP BY is_legacy, has_tickets\nORDER BY churn_pct DESC;`,
    starter: ``,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      const hasTickets = lq.includes('support_tickets');
      const hasPlanCondition = lq.includes('plan_id') || lq.includes('plans');
      return hasTickets && hasPlanCondition;
    },
    explanation: `<p><strong>The technique:</strong> a <em>horizontal</em> cut across two attributes — an old plan <strong>and</strong> 2+ open service tickets.</p>\n<p><strong>How it works:</strong></p>\n<ul>\n<li>A CTE (<code>WITH</code>) that computes two flags for each customer: <code>is_legacy</code> (track 1 or 2) and the number of open referrals in the last 90 days (a correlated subquery).</li>\n<li><code>GROUP BY is_legacy, has_tickets</code> — groups customers into the 4 possible intersections of the two conditions.</li>\n<li>The calculation reveals the "top risk segment" — the customers where both signals are impacted together.</li>\n</ul>\n<p><strong>Why this matters:</strong> In Customer Analytics, <em>risk segmentation</em> is the core of every churn-warning system (Churn Prediction). The idea: you don't need to predict churn for every customer — it's enough to know which X% group is at the highest risk and save them.</p>`,
    insight: `<strong>The catastrophic segment:</strong> customers who combine <code>old plan</code> + <code>2+ open tickets</code>\n    churn at a rate of ~<code>43%</code> — over 3x the average!\n    This segment is relatively small (~150-200 customers), but it's the immediate opportunity: <em>every customer handled here\n    is worth 3-4x the impact</em>.`,
  },

  {
    title: '10. Ranking with a Window Function',
    badge: '🔥 RANK() OVER',
    question: `Now for the next step: <strong>window functions</strong>. Rank the tracks by churn rate — show name, number of customers, churn_pct, and <strong>rank</strong>. Use <code>RANK()</code> or <code>DENSE_RANK()</code> over <code>OVER (ORDER BY churn_pct DESC)</code>.\n    <em>Why does this matter</em>: window functions allow rank, average, and aggregate calculations without losing row-level detail — unlike a regular GROUP BY.`,
    hintText: `The structure: first a CTE that computes churn_pct per track (exactly like in step 3), and then an outer <code>SELECT</code> that adds a column: <code>RANK() OVER (ORDER BY churn_pct DESC) AS rank</code>. Note — <code>OVER()</code> always comes <em>after</em> the function name.`,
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
    explanation: `<p><strong>The technique:</strong> <code>RANK() OVER (ORDER BY ...)</code> — a Window Function that ranks all the rows by value, without collapsing them.</p>\n<p><strong>How it works:</strong></p>\n<ul>\n<li>First a CTE that computes <code>churn_pct</code> for each track (like in step 3).</li>\n<li><code>OVER (ORDER BY churn_pct DESC)</code> — defines the window: all plans together, sorted from worst (high churn rate) to best. Here there is <em>no</em> <code>PARTITION BY</code> because you're ranking all the plans as one group.</li>\n<li><code>RANK()</code> — gives a rank number, with <em>the same rank for equal values</em> (1, 1, 3 instead of 1, 2, 3). <code>DENSE_RANK()</code> is similar but without gaps (1, 1, 2).</li>\n</ul>\n<p><strong>Why this matters:</strong> Window Functions are the reason SQL didn't stay stuck in 1990. They let you compute context-dependent metrics (position within a group) <em>without</em> losing the detail. Alternatives: <code>DENSE_RANK</code> (1, 1, 2) or <code>ROW_NUMBER</code> (1, 2, 3, always distinct).</p>`,
    insight: `<strong>You've discovered the power of Window Functions!</strong>\n    <code>Veteran Plan 10</code> and <code>Veteran Plan 5</code> take the top two spots.\n    <ul>\n      <li><code>RANK()</code> — gives the same rank in case of a tie, but "skips" (1, 1, 3, 4...)</li>\n      <li><code>DENSE_RANK()</code> — the same rank on ties, with no gaps (1, 1, 2, 3...)</li>\n      <li><code>ROW_NUMBER()</code> — always unique (1, 2, 3, 4...)</li>\n    </ul>\n    The advantage: you got a ranking <em>without losing</em> the detail of every row.`,
  },

  {
    title: '11. Monthly trend with LAG()',
    badge: '🔥 WINDOW · LAG',
    question: `In step 2 you saw the jump in Q1. Now <strong>quantify it</strong>: for each month, show the number of churns, the previous month, and the <em>percent change</em>.\n    Use <code>LAG()</code> — a window function that returns a value from the previous row.\n    <em>Why this matters</em>: trend analysis is the bread and butter of BI — month over month, quarter over quarter, week over week.`,
    hintText: `<code>LAG(churns)</code> returns the value of <code>churns</code> from the previous row (per the <code>ORDER BY</code> inside <code>OVER</code>).\n    Percent change: <code>(current - prev) / prev * 100</code>. Note — in the first month <code>LAG()</code> will return <code>NULL</code>.`,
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
    explanation: `<p><strong>The technique:</strong> <code>LAG()</code> Window Function — pulls a value from a previous row without a self JOIN.</p>\n<p><strong>How it works:</strong></p>\n<ul>\n<li><code>LAG(churns) OVER (ORDER BY month)</code> — for each month, brings the churns of the previous month.</li>\n<li>Compare the current month to the previous month — calculate percent change.</li>\n<li>Without <code>LAG</code> you'd need a self JOIN or a complicated subquery for every row.</li>\n</ul>\n<p><strong>Why this matters:</strong> LAG/LEAD are the tool for time trend analysis. Every time you see "<em>month-over-month growth rate</em>" under a report — underneath, that’s LAG. A similar pattern: <code>FIRST_VALUE</code>, <code>LAST_VALUE</code>, <code>NTH_VALUE</code>.</p>`,
    insight: `<strong>The jump screams from the data:</strong>\n    <ul>\n      <li>October → November → December 2025: stable numbers, small changes</li>\n      <li>December 2025 → <code>January 2026</code>: <strong>a jump of hundreds of percent</strong></li>\n      <li>February and March: a new, higher level</li>\n    </ul>\n    <code>LAG()</code> saves you clunky self-joins. For time trends it's an essential tool.`,
  },

  {
    title: '12. Personal analysis with a Correlated Subquery',
    badge: '🔥 SUBQUERY',
    question: `Advanced question: <strong>For every customer who churned, how many open tickets did they have in the 30 days before their churn?</strong>\n    Every churned customer has a different churn date — so the answer has to be "personal" to each one. Use a <strong>correlated subquery</strong>.\n    Show the 10 churned customers with the most open tickets before churning.`,
    hintText: `<code>Correlated subquery</code> = a subquery that uses a row from the outer query.\n    The structure: <code>SELECT c.customer_id, (SELECT COUNT(*) FROM tickets t WHERE t.customer_id = c.customer_id AND ...) AS x FROM customers c</code>.\n    Here both <code>c.customer_id</code> and <code>c.churn_date</code> are used inside the subquery.`,
    hintCode: `SELECT\n  c.customer_id,\n  c.full_name,\n  c.city,\n  c.churn_date,\n  (SELECT COUNT(*)\n   FROM support_tickets t\n   WHERE t.customer_id = c.customer_id\n     AND t.status = 'open'\n     AND t.created_at >= date(c.churn_date, '-30 days')\n     AND t.created_at < c.churn_date\n  ) AS open_tickets_30d_before\nFROM customers c\nWHERE c.status = 'churned'\nORDER BY open_tickets_30d_before DESC, c.churn_date DESC\nLIMIT 10;`,
    starter: ``,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      const selectCount = (lq.match(/select/g) || []).length;
      if (selectCount < 2) return false;
      return lq.includes('support_tickets') && (lq.includes('churned') || lq.includes('churn_date'));
    },
    explanation: `<p><strong>The technique:</strong> <strong>Correlated Subquery</strong> — a subquery that runs for each row separately, with a reference to the outer row.</p>\n<p><strong>How it works:</strong></p>\n<ul>\n<li>The outer query runs over every customer.</li>\n<li>For each customer, the subquery runs: <code>SELECT COUNT(*) FROM support_tickets t WHERE t.customer_id = c.customer_id AND ...</code> — and counts the open tickets in the 30 days before <em>their</em> churn date.</li>\n<li>It's <em>correlated</em> because the subquery depends on the value of the outer row.</li>\n</ul>\n<p><strong>Why this matters:</strong> Correlated Subqueries are powerful but <em>slow</em> — they run once per row. On 1,000 rows that's fine, on 1 million it's slow. <em>Alternative</em>: you can often convert it to a JOIN + GROUP BY that runs only once. Know when to use each.</p>`,
    insight: `<strong>The power of Correlated Subqueries:</strong> for every churned customer you got their own personal analysis.\n    The most extreme churners held 3-5 open tickets in the month before churning — <em>an early sign that could have been caught</em>.\n    <strong>In practice</strong>: this analysis is the basis for a proactive retention model —\n    "a customer with 2+ open tickets opened in the last 30 days = high risk → automatic escalation".\n    That's how you build a feature for a dashboard/algorithm.`,
  },

  {
    title: '13. Build the final analysis',
    badge: 'Summary and recommendations',
    isFinal: true,
    question: `You've reached the final stage. <strong>Bring together the whole analysis</strong> in a response to the CMO:\n    What is the main hypothesis? What are the decisive findings? What 3 actions does he need to take this week?\n    This is a written composition — not SQL.`,
    hintText: `Recommended structure:`,
    hintCode: `Hypothesis (one sentence): the rise in churn is due to...\n\nKey findings:\n1. ...\n2. ...\n3. ...\n\n3 immediate actions:\na. ...\nb. ...\nc. ...`,
    starter: null,
    validate: () => false,
    explanation: `<p><strong>The summary step:</strong> here you are not writing SQL — you are translating everything you found into a business answer.</p>\n<p><strong>How to build a good answer:</strong></p>\n<ul>\n<li><strong>Hypothesis:</strong> a concise claim about the root cause. Example: "<em>the jump in churn is mainly caused by X, Y, Z</em>".</li>\n<li><strong>Findings:</strong> 3-5 bullet points, each with a specific number. <em>Don't write "the old tracks are problematic"</em> — write "<em>Track X has 32% churn vs 6% in the new tracks</em>".</li>\n<li><strong>Recommendation:</strong> a specific action with a measured impact. <em>Don't write "improve service"</em> — write "<em>Move the top 1,200 at-risk customers to Plan B with a 15% discount — expected churn savings: 4-6%</em>".</li>\n</ul>\n<p><strong>Why this matters:</strong> a data analyst interview <em>never</em> ends at the query — it always ends at the business truth. An analyst who knows SQL but doesn’t know how to summarize is a data engineer. An analyst who knows how to summarize without SQL is a consultant. Only a combination of both is a <strong>Data Analyst</strong>.</p>`,
  },
];
async function init() {
  try {
    setLoaderText('Initializing SQL.js...');
    const SQL = await initSqlJs({
      locateFile: f => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${f}`
    });

    setLoaderText('Decoding the database...');
    const b64 = document.getElementById('db-init').textContent.trim();
    const compressed = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
    const dbBytes = pako.inflate(compressed);
    APP.db = new SQL.Database(dbBytes);

    setLoaderText('checking...');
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
    setLoaderText('error: ' + e.message);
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
        ? `<div class="hint-code-block hint-code-unlocked">\n             <div class="hint-code-header">\n               <span class="hint-code-label">💡 Example SQL</span>\n               <span class="hint-code-unlocked-tag">Unlocked</span>\n             </div>\n             <pre>${escapeHtml(step.hintCode)}</pre>\n           </div>`
        : `<div class="hint-code-block hint-code-locked">\n             <div class="hint-code-locked-content">\n               <div class="lock-icon">🔒</div>\n               <div class="lock-title">The example code is locked</div>\n               <div class="lock-text">Run at least one query to unlock the example solution.</div>\n             </div>\n           </div>`);

  return `
    <button class="hint-toggle" data-hint-toggle>💡 Hint</button>\n    <div class="hint-content" id="hint-content">\n      <div class="hint-text">${step.hintText}</div>\n      ${codeBlockHtml}\n    </div>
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
    <div class="case-banner" id="case-banner">\n      <div class="case-banner-info">\n        <span class="case-banner-tag">CASE #01</span>\n        <div class="case-banner-content">\n          <div class="case-banner-title">A Jump in Churn in Q1 2026</div>\n          <div class="case-banner-subtitle">Click to view the full briefing and the business context</div>\n        </div>\n      </div>\n      <div class="case-banner-arrow">←</div>\n    </div>
  `;

  if (isFinal) {
    card.innerHTML = `
      ${banner}\n      <div class="step-badge ${isComplete?'complete':''}">${isComplete?'✓ Submitted':'Step 10 · '+step.badge}</div>\n      <div class="step-title">${step.title}</div>\n      <div class="step-question">${step.question}</div>\n      ${renderHintSection(step, true)}\n\n      <div class="final-form-group">\n        <label class="final-form-label">1. Your main hypothesis</label>\n        <div class="final-form-hint">One sentence: what's the main reason for the rise in churn?</div>\n        <textarea class="final-textarea" id="final-hypothesis" placeholder="The rise in churn is mainly driven by...">${escapeForTextarea(APP.finalAnswers.hypothesis)}</textarea>\n      </div>\n\n      <div class="final-form-group">\n        <label class="final-form-label">2. The Decisive Findings</label>\n        <div class="final-form-hint">3-4 findings that support the hypothesis. Write the data you found.</div>\n        <textarea class="final-textarea" id="final-findings" style="min-height:140px;" placeholder="1. ...&#10;2. ...&#10;3. ...">${escapeForTextarea(APP.finalAnswers.findings)}</textarea>\n      </div>\n\n      <div class="final-form-group">\n        <label class="final-form-label">3. Three immediate actions for the CMO</label>\n        <div class="final-form-hint">What does he need to do this week? Operational steps.</div>\n        <textarea class="final-textarea" id="final-recommendation" style="min-height:140px;" placeholder="a. ...&#10;b. ...&#10;c. ...">${escapeForTextarea(APP.finalAnswers.recommendation)}</textarea>\n      </div>\n\n      <div class="step-nav-bar">\n        <button class="btn btn-ghost btn-large" id="btn-prev">◂ Previous step</button>\n        <button class="btn btn-success btn-large" id="btn-submit-final">📤 Submit the analysis</button>\n      </div>
    `;
    document.getElementById('btn-prev').onclick = () => setupStep(idx - 1);
    document.getElementById('btn-submit-final').onclick = submitFinal;
  } else {
    card.innerHTML = `
      ${banner}\n      <div class="step-badge ${isComplete?'complete':''}">${isComplete?'✓ Complete':'Step '+(idx+1)+' · '+step.badge}</div>\n      <div class="step-title">${step.title}</div>\n      <div class="step-question">${step.question}</div>\n\n      ${renderHintSection(step, state.hasAttempted)}\n\n      <div class="editor-block">\n        <div class="editor-toolbar">\n          <span class="toolbar-label">SQL Query</span>\n          <div class="toolbar-actions">\n            <button class="btn btn-ghost" id="btn-clear">Clear</button>\n            <button class="btn btn-primary" id="btn-run">▶ Run (Ctrl+Enter)</button>\n          </div>\n        </div>\n        <div class="editor-wrapper">\n          <textarea id="sql-editor">${escapeForTextarea(state.lastQuery || step.starter || '')}</textarea>\n        </div>\n      </div>\n\n      <div class="results-block">\n        <div class="results-header">\n          <span id="results-info">— waiting for a query</span>\n          <span id="results-time"></span>\n        </div>\n        <div class="query-feedback" id="query-feedback">\n          <span class="query-feedback-icon"></span>\n          <span class="query-feedback-text"></span>\n        </div>\n        <div class="results-body" id="results-body">\n          <div class="results-empty">Click "Run" to execute the query</div>\n        </div>\n      </div>\n\n      <div class="insight-card ${isComplete?'show':''}" id="insight-card">\n        <div class="insight-header">\n          <div class="insight-icon">✓</div>\n          <div class="insight-title">Insight — what you discovered</div>\n        </div>\n        <div class="insight-text">${step.insight}</div>\n      </div>\n\n      <div class="explanation-card ${isComplete?'show':''}" id="explanation-card">\n        <div class="explanation-header">\n          <div class="explanation-icon">📘</div>\n          <div class="explanation-title">Query explanation — how it works</div>\n        </div>\n        <div class="explanation-body">${step.explanation || '<em style="color:var(--text-muted)">No explanation available for this step.</em>'}</div>\n      </div>\n\n      <div class="step-nav-bar">\n        <button class="btn btn-ghost btn-large" id="btn-prev" ${idx===0?'disabled':''}>◂ Previous</button>\n        <button class="skip-link" id="btn-skip">Mark as completed manually →</button>\n        <button class="btn btn-primary btn-large" id="btn-next" ${idx===STEPS.length-1?'disabled':''}>Next ▸</button>\n      </div>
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
          badge.textContent = '✓ completed';
        }
        showFeedback('correct', '✓',
          wasComplete
            ? '<strong>Correct again!</strong> The query matches the pattern. You succeeded this time too.'
            : '<strong>Correct!</strong> You identified the right pattern. The insight is revealed below. You can move to the next step.'
        );
      } else {
        showFeedback('not-matched', '🔄',
          wasComplete
            ? '<strong>The query doesn\'t match the expected pattern for this step</strong> — but you\'ve already completed the step, so there\'s no problem.'
            : '<strong>The query ran, but not exactly what we were looking for</strong> — try a different approach, or check the hint (the code just opened for you).'
        );
      }
    }
  } catch (e) {
    const wasAttempted = APP.stepState[idx].hasAttempted;
    APP.stepState[idx].hasAttempted = true;
    if (!wasAttempted) unlockHintCode(idx);

    document.getElementById('results-body').innerHTML =
      `<div class="results-error">SQL Error: ${escapeHtml(e.message)}</div>`;
    document.getElementById('results-info').innerHTML = '<span style="color:var(--red)">Error</span>';
    document.getElementById('results-time').textContent = '';

    showFeedback('error-fb', '❌',
      `<strong>SQL error in the query</strong> — fix the syntax and try again. (Error details below)`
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
    <div class="hint-code-header">\n      <span class="hint-code-label">💡 Example SQL</span>\n      <span class="hint-code-unlocked-tag">✓ Unlocked</span>\n    </div>\n    <pre>${escapeHtml(step.hintCode)}</pre>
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
    body.innerHTML = '<div class="results-empty">The query ran successfully — no results</div>';
    info.innerHTML = '<strong>OK</strong> · 0 rows';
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
      html += `<td class="${isHebrew?'he':''}">${cell===null?'<span style="color:#5d6b7d">NULL</span>':escapeHtml(String(cell))}</td>`;
    }
    html += '</tr>';
  }
  html += '</tbody></table>';
  body.innerHTML = html;

  const moreNote = rows.length > 500 ? ` (showing 500/${rows.length.toLocaleString()})` : '';
  info.innerHTML = `<strong>OK</strong> · ${rows.length.toLocaleString()} rows${moreNote}`;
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
        h += `<td class="${isHebrew?'he':''}">${cell===null?'<span style="color:#5d6b7d">NULL</span>':escapeHtml(String(cell))}</td>`;
      }
      h += '</tr>';
    }
    h += '</tbody></table>';
    dataHtml = h;
  } else {
    dataHtml = '<div style="padding:24px;text-align:center;color:var(--text-muted);">No rows to display</div>';
  }

  view.innerHTML = `
    <div class="db-view-header">\n      <div class="db-view-name">${tblName}</div>\n      <div class="db-view-meta">\n        <span><strong>${rc.toLocaleString()}</strong> rows</span>\n        <span><strong>${colCount}</strong> columns</span>\n      </div>\n    </div>\n\n    <div class="db-view-section-title">\n      <span>📋 Schema · columns</span>\n    </div>\n    <table class="db-schema-table">\n      <thead>\n        <tr><th>Column name</th><th>Type</th><th>Attributes</th></tr>\n      </thead>\n      <tbody>\n        ${schemaRows}\n      </tbody>\n    </table>\n\n    <div class="db-view-section-title">\n      <span>📊 Data view · first ${rows.length} rows</span>\n      <div class="db-data-controls">\n        <button data-rows="20" class="${limit===20?'active':''}">20</button>\n        <button data-rows="50" class="${limit===50?'active':''}">50</button>\n        <button data-rows="200" class="${limit===200?'active':''}">200</button>\n      </div>\n    </div>\n    <div class="db-data-wrap">\n      <div class="db-data-scroll">\n        ${dataHtml}\n      </div>\n    </div>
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
    alert('Fill in all fields before submitting');
    return;
  }

  APP.finalAnswers = { hypothesis: hyp, findings: fnd, recommendation: rec };
  APP.stepState[STEPS.length - 1].complete = true;

  const fullText = [hyp, fnd, rec].join(' ').toLowerCase();
  const allQueries = Object.values(APP.stepState).map(s => s.lastQuery).join(' ').toLowerCase();

  const criteria = [
    {
      title: 'Identifying old tracks as a key factor',
      detail: 'The tracks Veteran Track 5 / Veteran Track 10 are the source of most of the churn',
      keywords: ['Long-standing track 5', 'Long-standing track 10', 'track', 'old', 'legacy'],
      weight: 25,
    },
    {
      title: 'Identifying the impact of open service tickets',
      detail: 'Open tickets predict churn (2x)',
      keywords: ['face of', 'ticket', 'service', 'support', 'open'],
      weight: 20,
    },
    {
      title: 'Identifying overage patterns',
      detail: 'Repeated overage charges cause churn',
      keywords: ['overage', 'charge', 'invoice', 'browsing', 'bill'],
      weight: 15,
    },
    {
      title: 'Cross-referencing factors (at-risk segment)',
      detail: 'Identifying that accumulating factors produce extreme risk',
      keywords: ['segment', 'combines', 'combination', 'together', 'also', 'cumulative'],
      weight: 10,
    },
    {
      title: 'An immediate operational recommendation',
      detail: 'There\'s a specific and clear recommendation for action this week',
      keywords: ['upgrade', 'proposal', 'retention', 'contact', 'promotion', 'suggestion of', 'escalation', 'sla', 'turned', 'team'],
      weight: 15,
    },
    {
      title: 'Data-driven analysis (not gut feeling)',
      detail: 'There are numbers, percentages, and use of queries',
      keywords: ['%', 'percent', '32', '30', '22', '18', '50', '55', '43', 'times'],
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
  let label = '🔴 Start — back to the data';
  if (score >= 85) label = '🏆 Excellent analysis — ready to present to the CMO';
  else if (score >= 70) label = '👍 Good analysis — a few points missing';
  else if (score >= 50) label = '🟡 Partial — deeper investigation needed';

  let html = `
    <div class="eval-score">\n      <div class="eval-score-num">${score}<span style="font-size:24px;color:var(--text-muted);">/100</span></div>\n      <div class="eval-score-label">${label}</div>\n    </div>\n\n    <div class="eval-summary-grid">\n      <div class="eval-cell"><div class="eval-cell-num">${completedSteps}/${STEPS.length}</div><div class="eval-cell-label">Steps</div></div>\n      <div class="eval-cell"><div class="eval-cell-num">${results.filter(r=>r.level==='hit').length}</div><div class="eval-cell-label">Criteria fully met</div></div>\n      <div class="eval-cell"><div class="eval-cell-num">${results.filter(r=>r.level==='partial').length}</div><div class="eval-cell-label">Partial</div></div>\n    </div>\n\n    <div class="eval-criteria">
  `;
  for (const r of results) {
    const icon = r.level==='hit' ? '✓' : r.level==='partial' ? '◐' : '✗';
    html += `
      <div class="eval-criterion ${r.level}">
        <div class="eval-icon ${r.level}">${icon}</div>
        <div class="eval-criterion-body">
          <div class="eval-criterion-title">${r.title} <span style="color:var(--text-muted);font-weight:400;">(${r.pts}/${r.weight})</span></div>
          <div class="eval-criterion-detail">${r.detail}</div>
        </div>
      </div>
    `;
  }
  html += '</div>';

  html += `
    <div class="ground-truth">\n      <div class="ground-truth-title">⌬ The full analysis we would have expected</div>\n      <p><strong>Hypothesis:</strong> the rise in Churn is caused by the accumulation of three factors, stronger in the older plans:</p>\n      <ul>\n        <li><strong>Legacy plans</strong> (<code>Legacy Plan 5</code>, <code>Legacy Plan 10</code>) — ~30% churn vs. ~6% in the new plans. Only 25% of the base, but 60% of the churners.</li>\n        <li><strong>Service experience</strong> — customers with 2+ open tickets churn at-~22% ( 2 x the baseline).</li>\n        <li><strong>Recurring overage charges</strong> (3+ months) — ~18% churn. Especially on older plans with low data limits.</li>\n      </ul>\n      <p style="margin-top:12px;"><strong>Critical segment:</strong> the combination of an old track + open tickets = ~43% churn. Needs immediate attention.</p>\n      <p style="margin-top:12px;"><strong>3 immediate actions:</strong></p>\n      <ul>\n        <li>The retention team should call the 150-200 customers in the critical segment this week, offering a move to the <code>unlimited plan</code> at a promotional rate.</li>\n        <li>An upgrade campaign for all 1,400+ active customers on the old tracks.</li>\n        <li>New SLA: every ticket open for more than 7 days gets automatic escalation to a manager.</li>\n      </ul>\n    </div>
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
    if (confirm('Reset the investigation? All progress will be deleted.')) {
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

