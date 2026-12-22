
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

// ============ THE 10 STEPS ============
// Each step has: hintText (always visible when hint opened) + hintCode (locked until first attempt)
const STEPS = [
  {
    title: '1. 问题的规模',
    badge: '全局视角',
    question: `首先，让我们了解问题的规模。<strong>公司总共有多少客户</strong>，其中有多少流失了？<strong>整体流失率是多少</strong>？CMO 说是 12-13%——确认你在数据中看到的是同一个数字。`,
    hintText: `从对 <code>customers</code> 表的一个简单查询开始。用 <code>COUNT</code> 配合 <code>CASE WHEN</code> 或 <code>SUM</code> 来计算流失者的百分比。`,
    hintCode: `SELECT
  COUNT(*) AS total,
  SUM(CASE WHEN status = 'churned' THEN 1 ELSE 0 END) AS churned,
  ROUND(100.0 * SUM(CASE WHEN status = 'churned' THEN 1 ELSE 0 END) / COUNT(*), 1) AS churn_pct
FROM customers;`,
    starter: `-- Step 1: the size of the problem
-- Goal: calculate the total customers, how many churned, and the churn rate.
-- Useful fields: customers.status  (active / churned)

`,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('customers')) return false;
      if (!lq.includes('count(')) return false;
      return lq.includes('churn') || lq.includes('status');
    },
    insight: `<strong>问题的规模得到了确认：</strong>在 6,000 名客户中，约 <code>764</code> 名流失了（约 <code>12.7%</code>）。
    这确实是 3% 历史流失率的 4 倍。但这只是开始——现在我们需要理解<em>何时</em>、<em>谁</em>，以及<em>为什么</em>。`,
  },

  {
    title: '2. 高峰是何时发生的？',
    badge: '时间分析',
    question: `CMO 说 2026 年第一季度是出问题的季度。<strong>证明它</strong>：按月或按季度显示流失。高峰真的在第一季度吗，还是一个渐进的趋势？`,
    hintText: `用 <code>churn_events</code> 表，并把 <code>churn_date</code> 通过 <code>strftime</code> 来按月或季度分组。注意格式：<code>'%Y-%m'</code>。`,
    hintCode: `SELECT
  strftime('%Y-%m', churn_date) AS month,
  COUNT(*) AS churns
FROM churn_events
GROUP BY month
ORDER BY month;`,
    starter: `-- Step 2: when was the spike?
-- Goal: show the number of churns by month (or quarter).
-- Useful fields: churn_events.churn_date
-- Especially useful: SQLite's strftime('%Y-%m', ...) function

`,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('churn_events') && !lq.includes('churn_date')) return false;
      if (!lq.includes('group by')) return false;
      return lq.includes('strftime') || lq.includes('month') || lq.includes('quarter');
    },
    insight: `<strong>高峰确实集中在 2026 年第一季度：</strong>约 <code>85%</code> 的流失发生在 2026 年 1-3 月。
    在更早的月份里每月有 10-15 次流失；在 1-3 月跳升到每月 200+ 次。
    这意味着在此期间客户环境中<em>有什么发生了变化</em>。`,
  },

  {
    title: '3. 哪些套餐在受苦？',
    badge: '按套餐细分',
    question: `现在我们来分段：<strong>哪些套餐</strong>的流失率最高？为每个套餐计算流失率。有没有异常的套餐？`,
    hintText: `把 <code>customers</code> 与 <code>plans</code> 做 <code>JOIN</code>，然后像第 1 步那样 <code>GROUP BY plan_name</code> 并进行百分比计算。最后——<code>ORDER BY churn_pct DESC</code>。`,
    hintCode: `SELECT
  p.plan_name,
  COUNT(*) AS total,
  SUM(CASE WHEN c.status = 'churned' THEN 1 ELSE 0 END) AS churned,
  ROUND(100.0 * SUM(CASE WHEN c.status = 'churned' THEN 1 ELSE 0 END) / COUNT(*), 1) AS churn_pct
FROM customers c
JOIN plans p ON c.plan_id = p.plan_id
GROUP BY p.plan_name
ORDER BY churn_pct DESC;`,
    starter: `-- Step 3: churn by plan
-- Write a query showing the churn rate for each plan`,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('plans') || !lq.includes('customers')) return false;
      if (!lq.includes('group by')) return false;
      if (rows && rows.length >= 2) {
        const firstRowStr = JSON.stringify(rows[0]);
        return firstRowStr.includes('Legacy Plan 10') || firstRowStr.includes('Legacy Plan 5');
      }
      return false;
    },
    insight: `<strong>两个旧套餐是问题的主要来源：</strong>
    <ul>
      <li><code>Legacy Plan 10</code>：<strong>约 32% 流失</strong></li>
      <li><code>Legacy Plan 5</code>：<strong>约 30% 流失</strong></li>
      <li>所有较新的套餐：<strong>仅 4-8% 流失</strong></li>
    </ul>
    差距巨大。旧套餐只占客户群的约 25%，却占了约 60% 的流失者。`,
  },

  {
    title: '4. 旧套餐有什么特别之处？',
    badge: '诊断',
    question: `太棒了——但他们为什么流失？我们来看看套餐本身。<strong>是什么</strong>把 <code>Legacy Plan 5</code> 和 <code>Legacy Plan 10</code> 与较新的套餐<strong>区分开来</strong>？价格？数据流量？上线日期？`,
    hintText: `对 <code>plans</code> 的一个简单查询，显示所有属性。特别留意 <code>monthly_price</code>、<code>data_gb</code> 和 <code>launched_date</code>。你也可以计算每 GB 的价格。`,
    hintCode: `SELECT
  plan_name,
  monthly_price,
  data_gb,
  ROUND(monthly_price / data_gb, 2) AS price_per_gb,
  launched_date
FROM plans
ORDER BY launched_date;`,
    starter: `-- Step 4: what is special about the old plans?
-- Goal: compare all the plans — price, data, launch date.
-- Useful fields: plans.monthly_price, data_gb, launched_date

`,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('plans')) return false;
      return lq.includes('price') || lq.includes('data_gb') || lq.includes('launched') || lq.includes('monthly');
    },
    insight: `<strong>旧套餐更贵、提供的更少：</strong>
    <ul>
      <li><code>Legacy Plan 5</code>（2018）：₪129 换<strong>仅仅 5GB</strong> = ₪25.8/GB</li>
      <li><code>Legacy Plan 10</code>（2019）：₪99 换 <strong>10GB</strong> = ₪9.9/GB</li>
      <li><code>Plan 20</code>（2022）：₪69 换 20GB = <strong>₪3.45/GB</strong>——比 Legacy Plan 5 划算 7 倍！</li>
    </ul>
    旧套餐上的客户<em>付得更多、得到的更少</em>。瞥一眼竞争对手的价目表——他们就做出了决定。`,
  },

  {
    title: '5. 服务的影响',
    badge: '第二个驱动因素',
    question: `昂贵的套餐只是其中一部分。<strong>未关闭的服务工单</strong>能预测流失吗？比较在过去 90 天内开过工单的客户和没有工单的客户之间的流失率。`,
    hintText: `第 1 步：对每个客户，统计他们在过去 90 天内有多少个未关闭的工单。第 2 步：<code>JOIN</code> 回 <code>customers</code> 并比较流失率。你可以用 <code>WITH</code>（一个 CTE）来组织逻辑。`,
    hintCode: `WITH open_recent AS (
  SELECT customer_id, COUNT(*) AS open_cnt
  FROM support_tickets
  WHERE status = 'Open'
    AND created_at >= date('2026-01-01', '-90 days')
  GROUP BY customer_id
)
SELECT
  CASE WHEN COALESCE(o.open_cnt, 0) >= 2 THEN '2+ open tickets' ELSE '0-1 tickets' END AS bucket,
  COUNT(*) AS customers,
  ROUND(100.0 * SUM(CASE WHEN c.status='churned' THEN 1 ELSE 0 END) / COUNT(*), 1) AS churn_pct
FROM customers c
LEFT JOIN open_recent o ON c.customer_id = o.customer_id
GROUP BY bucket;`,
    starter: `-- Step 5: the impact of service tickets
-- Compare churn rate between customers with 2+ open tickets and others`,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('support_tickets')) return false;
      if (!lq.includes('customers')) return false;
      return lq.includes('open') || lq.includes("'open'") || lq.includes('group by');
    },
    insight: `<strong>一个强烈而清晰的关系：</strong>在过去 90 天内有 <code>2 个以上未关闭工单</code> 的客户
    以约 <code>22%</code> 的比率流失，而客户群其余部分约为 <code>11%</code>。<em>风险翻倍</em>。
    当一个工单得不到解决，客户就会失去信任。这是一个独立的驱动因素，叠加在旧套餐的问题之上。`,
  },

  {
    title: '6. 数据用量和超额模式',
    badge: '第三个驱动因素',
    question: `现在看<strong>超额费用</strong>。那些反复支付远高于基础价格的客户——他们流失得更多吗？统计每个客户有多少个月被收取了超过基础价格 50% 以上的费用。`,
    hintText: `把 <code>usage_monthly</code>、<code>customers</code> 和 <code>plans</code> 做 <code>JOIN</code> 来比较 <code>overage_charges</code> 与 <code>monthly_price</code>。你可以用一个 CTE 统计每个客户的超额月份数，然后与流失交叉对照。`,
    hintCode: `WITH overage AS (
  SELECT u.customer_id,
         SUM(CASE WHEN u.overage_charges > 0.5 * p.monthly_price THEN 1 ELSE 0 END) AS over_months
  FROM usage_monthly u
  JOIN customers c USING(customer_id)
  JOIN plans p USING(plan_id)
  GROUP BY u.customer_id
)
SELECT
  CASE WHEN over_months >= 3 THEN '3+ overage months' ELSE 'fewer' END AS bucket,
  COUNT(*) AS customers,
  ROUND(100.0 * SUM(CASE WHEN c.status='churned' THEN 1 ELSE 0 END) / COUNT(*), 1) AS churn_pct
FROM overage o
JOIN customers c USING(customer_id)
GROUP BY bucket;`,
    starter: `-- Step 6: overage charges
-- Do customers with many extra charges churn more?`,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('usage_monthly')) return false;
      return lq.includes('overage') || lq.includes('bill_amount');
    },
    insight: `<strong>这也是一个真实的驱动因素：</strong>有 <code>3 个以上超额月份</code>（被收取超过基础价 50% 以上）的客户
    以约 <code>18%</code> 的比率流失，而其余约为 <code>11%</code>。每个月的意外收费一点点磨掉客户的耐心。
    <em>注意</em>：这与旧套餐相关——它们的额度最低，所以累积了更多超额。`,
  },

  {
    title: '7. 地理分析',
    badge: '在哪里',
    question: `<strong>有没有某个特定城市存在问题？</strong>也许是本地竞争对手或覆盖问题？把流失按城市细分并寻找异常值。`,
    hintText: `<code>GROUP BY city</code> 并进行流失率计算。用 <code>HAVING</code> 只筛选有足够客户（至少 100 个）的城市——否则小城市会给你带来误导性的百分比。`,
    hintCode: `SELECT
  city,
  COUNT(*) AS total,
  ROUND(100.0 * SUM(CASE WHEN status='churned' THEN 1 ELSE 0 END) / COUNT(*), 1) AS churn_pct
FROM customers
GROUP BY city
HAVING COUNT(*) >= 100
ORDER BY churn_pct DESC;`,
    starter: `-- Step 7: geographic analysis
-- Is there a city with especially high churn?`,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('city')) return false;
      return lq.includes('group by');
    },
    insight: `<strong>海法在高端尤为突出：</strong>约 <code>17-18%</code> 的流失率，而其他城市的平均为 12-13%。
    差距比之前的效应要小，但仍然显著。
    这<em>可能</em>表明有一个本地竞争对手的营销活动或一个网络问题。值得和运营团队核实。`,
  },

  {
    title: '8. 人口统计分段',
    badge: '是谁',
    question: `<strong>年龄会影响流失吗？</strong>把客户分成年龄组并检查。注意年龄不总是原因——有时它只是相关（相关，而非因果）。`,
    hintText: `用 <code>CASE WHEN</code> 把 <code>age</code> 分成组（例如 18-29、30-44、45-59、60+），然后对新的组 <code>GROUP BY</code>。`,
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
    starter: `-- Step 8: demographic segmentation by age
-- Split into age groups and check the churn rate`,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('age')) return false;
      return lq.includes('group by') || lq.includes('case when');
    },
    insight: `<strong>年龄有一个小的影响：</strong>60+ 组的流失率略高于平均（约 15% 对 12-13%）。
    这是一个弱效应——不是主要驱动因素，但在设计干预时值得记在心里
    （年长的客户可能需要一种不同的服务方式）。`,
  },

  {
    title: '9. 风险最高的细分群体',
    badge: '交叉分析',
    question: `终于到了有意思的部分：<strong>当两个因素结合时会发生什么？</strong>
    找出结合了<em>旧套餐</em> + <em>2 个以上未关闭工单</em>的细分群体。那里的流失率是多少？
    这就是应该立即进行干预的细分群体。`,
    hintText: `结合第 3 步和第 5 步的条件。一个带二元标志（<code>is_legacy</code>、<code>has_open_tickets</code>）的 CTE，然后对两个标志 <code>GROUP BY</code>。灾难性的细分群体就是两者都 = 1 的地方。`,
    hintCode: `WITH risk AS (
  SELECT c.customer_id, c.status,
    CASE WHEN c.plan_id IN (1, 2) THEN 1 ELSE 0 END AS is_legacy,
    (SELECT COUNT(*) FROM support_tickets t
     WHERE t.customer_id = c.customer_id
       AND t.status = 'Open'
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
    starter: `-- Step 9: the top risk segment
-- Find the intersection of an old plan + open tickets`,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      const hasTickets = lq.includes('support_tickets');
      const hasPlanCondition = lq.includes('plan_id') || lq.includes('plans');
      return hasTickets && hasPlanCondition;
    },
    insight: `<strong>灾难性的细分群体：</strong>结合了 <code>一个旧套餐</code> + <code>2 个以上未关闭工单</code> 的客户
    以约 <code>43%</code> 的比率流失——超过平均的 3 倍！
    这个细分群体相对较小（约 150-200 名客户），但它是眼前的机会：<em>你在这里处理的每一个客户
    都值 3-4 倍的影响</em>。`,
  },

  {
    title: '10. 用窗口函数排名',
    badge: '🔥 RANK() OVER',
    question: `现在进入下一个阶段：<strong>窗口函数</strong>。按流失率对套餐排名——显示名称、客户数量、churn_pct 和<strong>排名</strong>。用 <code>RANK()</code> 或 <code>DENSE_RANK()</code> 配合 <code>OVER (ORDER BY churn_pct DESC)</code>。
    <em>为什么重要</em>：窗口函数让你能计算排名、平均值和累计总和，而不会丢失行级别的细节——这与普通的 GROUP BY 不同。`,
    hintText: `结构：先用一个 CTE 计算每个套餐的 churn_pct（和第 3 步完全一样），然后用一个外层 <code>SELECT</code> 添加一列：<code>RANK() OVER (ORDER BY churn_pct DESC) AS rank</code>。注意——<code>OVER()</code> 总是<em>跟在</em>函数名<em>后面</em>。`,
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
    starter: `-- Step 10: ranking with a Window Function
-- Goal: rank the plans by churn rate using RANK() / DENSE_RANK()
-- Tip: use a CTE to compute churn_pct, then add a column: RANK() OVER (...)

`,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('rank') && !lq.includes('row_number')) return false;
      if (!lq.includes('over')) return false;
      return lq.includes('plan') || lq.includes('churn');
    },
    insight: `<strong>你已经见识到窗口函数的威力！</strong>
    <code>Legacy Plan 10</code> 和 <code>Legacy Plan 5</code> 占据了前两名。
    <ul>
      <li><code>RANK()</code>——并列时给相同排名，但会“跳号”（1、1、3、4……）</li>
      <li><code>DENSE_RANK()</code>——并列时相同排名，不跳号（1、1、2、3……）</li>
      <li><code>ROW_NUMBER()</code>——永远唯一（1、2、3、4……）</li>
    </ul>
    优势：你得到了一个排名，<em>而没有丢失</em>每一行的细节。`,
  },

  {
    title: '11. 用 LAG() 分析月度趋势',
    badge: '🔥 WINDOW · LAG',
    question: `在第 2 步你看到了第一季度的高峰。现在<strong>量化它</strong>：对每个月，显示流失数量、上一个月，以及<em>百分比变化</em>。
    用 <code>LAG()</code>——一个返回上一行的值的窗口函数。
    <em>为什么重要</em>：趋势分析是 BI 的看家本领——环比、季度环比、周环比。`,
    hintText: `<code>LAG(churns)</code> 返回上一行的 <code>churns</code> 值（按 <code>OVER</code> 内部的 <code>ORDER BY</code>）。
    百分比变化：<code>(current - prev) / prev * 100</code>。注意——在第一个月 <code>LAG()</code> 返回 <code>NULL</code>。`,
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
    starter: `-- Step 11: month-over-month trend with LAG()
-- Goal: for each month, show the number of churns + the previous month + percent change
-- Tip: use LAG(value) OVER (ORDER BY month)

`,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      if (!lq.includes('lag') && !lq.includes('lead')) return false;
      if (!lq.includes('over')) return false;
      return lq.includes('churn') || lq.includes('month');
    },
    insight: `<strong>高峰从数据中尖叫出来：</strong>
    <ul>
      <li>2025 年 10 月 → 11 月 → 12 月：数字稳定，变化很小</li>
      <li>2025 年 12 月 → <code>2026 年 1 月</code>：<strong>数百个百分点的跳升</strong></li>
      <li>2 月和 3 月：一个新的、高的水平</li>
    </ul>
    <code>LAG()</code> 帮你省掉笨重的自连接。对时间趋势来说它是一个必备工具。`,
  },

  {
    title: '12. 用相关子查询做客户级分析',
    badge: '🔥 SUBQUERY',
    question: `一个高级问题：<strong>对每个流失的客户，在他们流失前的 30 天里有多少个未关闭的工单？</strong>
    每个流失者的流失日期都不同——所以答案必须对每个人都是“个性化的”。用一个<strong>相关子查询</strong>。
    显示流失前未关闭工单最多的 10 个流失者。`,
    hintText: `<code>相关子查询</code> = 一个使用外层查询的某一行的子查询。
    结构：<code>SELECT c.customer_id, (SELECT COUNT(*) FROM tickets t WHERE t.customer_id = c.customer_id AND ...) AS x FROM customers c</code>。
    这里 <code>c.customer_id</code> 和 <code>c.churn_date</code> 都在子查询内部被使用。`,
    hintCode: `SELECT
  c.customer_id,
  c.full_name,
  c.city,
  c.churn_date,
  (SELECT COUNT(*)
   FROM support_tickets t
   WHERE t.customer_id = c.customer_id
     AND t.status = 'Open'
     AND t.created_at >= date(c.churn_date, '-30 days')
     AND t.created_at < c.churn_date
  ) AS open_tickets_30d_before
FROM customers c
WHERE c.status = 'churned'
ORDER BY open_tickets_30d_before DESC, c.churn_date DESC
LIMIT 10;`,
    starter: `-- Step 12: per-customer analysis with a Correlated Subquery
-- Goal: for each churned customer, count open tickets in the 30 days before churn
-- Tip: use (SELECT COUNT(*) FROM support_tickets WHERE ...) as a column
-- The subquery must reference c.customer_id and c.churn_date

`,
    validate: (q, cols, rows) => {
      const lq = q.toLowerCase();
      const selectCount = (lq.match(/select/g) || []).length;
      if (selectCount < 2) return false;
      return lq.includes('support_tickets') && (lq.includes('churned') || lq.includes('churn_date'));
    },
    insight: `<strong>相关子查询的威力：</strong>对每个流失者，你得到了他们自己的个性化分析。
    极端的流失者在流失前的一个月里持有 3-5 个未关闭的工单——<em>一个本可以被捕捉到的早期信号</em>。
    <strong>在实践中</strong>：这个分析是一个主动留存模型的基础——
    “一个在过去 30 天内开了 2 个以上未关闭工单的客户 = 高风险 → 自动升级处理”。
    这就是你如何为一个仪表板/算法构建一个特征。`,
  },

  {
    title: '13. 构建最终分析',
    badge: '总结与建议',
    isFinal: true,
    question: `你已经到达最后一步。<strong>把整个分析整合起来</strong>，作为给 CMO 的回应：
    主要假设是什么？决定性的发现有哪些？这一周他们应该采取哪 3 项行动？
    这是一份书面总结——不是 SQL。`,
    hintText: `推荐的结构：`,
    hintCode: `假设（一句话）：流失的上升主要由……驱动\n\n关键发现：\n1. ...\n2. ...\n3. ...\n\n3 项即时行动：\n1. ...\n2. ...\n3. ...`,
    starter: null,
    validate: () => false,
  },
];

// ============ INIT ============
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

    setLoaderText('Checking...');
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
    setLoaderText('Error: ' + e.message);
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
               <span class="hint-code-label">💡 Sample SQL</span>
               <span class="hint-code-unlocked-tag">Unlocked</span>
             </div>
             <pre>${escapeHtml(step.hintCode)}</pre>
           </div>`
        : `<div class="hint-code-block hint-code-locked">
             <div class="hint-code-locked-content">
               <div class="lock-icon">🔒</div>
               <div class="lock-title">Sample code locked</div>
               <div class="lock-text">Run at least one query to unlock the sample solution.</div>
             </div>
           </div>`);

  return `
    <button class="hint-toggle" data-hint-toggle>💡 Hint</button>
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
          <div class="case-banner-title">2026 年第一季度流失激增</div>
          <div class="case-banner-subtitle">Click to view the full briefing and business context</div>
        </div>
      </div>
      <div class="case-banner-arrow">←</div>
    </div>
  `;

  if (isFinal) {
    card.innerHTML = `
      ${banner}
      <div class="step-badge ${isComplete?'complete':''}">${isComplete?'✓ Submitted':'Step 10 · '+step.badge}</div>
      <div class="step-title">${step.title}</div>
      <div class="step-question">${step.question}</div>
      ${renderHintSection(step, true)}

      <div class="final-form-group">
        <label class="final-form-label">1. Your main hypothesis</label>
        <div class="final-form-hint">One sentence: what is the main reason for the rise in churn?</div>
        <textarea class="final-textarea" id="final-hypothesis" placeholder="The rise in churn is mainly due to...">${escapeForTextarea(APP.finalAnswers.hypothesis)}</textarea>
      </div>

      <div class="final-form-group">
        <label class="final-form-label">2. The decisive findings</label>
        <div class="final-form-hint">3-4 findings that support the hypothesis. Write the data you found.</div>
        <textarea class="final-textarea" id="final-findings" style="min-height:140px;" placeholder="1. ...&#10;2. ...&#10;3. ...">${escapeForTextarea(APP.finalAnswers.findings)}</textarea>
      </div>

      <div class="final-form-group">
        <label class="final-form-label">3. Three immediate actions for the CMO</label>
        <div class="final-form-hint">What should they do this week? Operational steps.</div>
        <textarea class="final-textarea" id="final-recommendation" style="min-height:140px;" placeholder="a. ...&#10;b. ...&#10;c. ...">${escapeForTextarea(APP.finalAnswers.recommendation)}</textarea>
      </div>

      <div class="step-nav-bar">
        <button class="btn btn-ghost btn-large" id="btn-prev">◂ Previous step</button>
        <button class="btn btn-success btn-large" id="btn-submit-final">📤 Submit the analysis</button>
      </div>
    `;
    document.getElementById('btn-prev').onclick = () => setupStep(idx - 1);
    document.getElementById('btn-submit-final').onclick = submitFinal;
  } else {
    card.innerHTML = `
      ${banner}
      <div class="step-badge ${isComplete?'complete':''}">${isComplete?'✓ Completed':'Step '+(idx+1)+' · '+step.badge}</div>
      <div class="step-title">${step.title}</div>
      <div class="step-question">${step.question}</div>

      ${renderHintSection(step, state.hasAttempted)}

      <div class="editor-block">
        <div class="editor-toolbar">
          <span class="toolbar-label">SQL Query</span>
          <div class="toolbar-actions">
            <button class="btn btn-ghost" id="btn-clear">Clear</button>
            <button class="btn btn-primary" id="btn-run">▶ Run (Ctrl+Enter)</button>
          </div>
        </div>
        <div class="editor-wrapper">
          <textarea id="sql-editor">${escapeForTextarea(state.lastQuery || step.starter || '')}</textarea>
        </div>
      </div>

      <div class="results-block">
        <div class="results-header">
          <span id="results-info">— waiting for a query</span>
          <span id="results-time"></span>
        </div>
        <div class="query-feedback" id="query-feedback">
          <span class="query-feedback-icon"></span>
          <span class="query-feedback-text"></span>
        </div>
        <div class="results-body" id="results-body">
          <div class="results-empty">Click "Run" to execute the query</div>
        </div>
      </div>

      <div class="insight-card ${isComplete?'show':''}" id="insight-card">
        <div class="insight-header">
          <div class="insight-icon">✓</div>
          <div class="insight-title">Insight — what you discovered</div>
        </div>
        <div class="insight-text">${step.insight}</div>
      </div>

      <div class="step-nav-bar">
        <button class="btn btn-ghost btn-large" id="btn-prev" ${idx===0?'disabled':''}>◂ 上一步</button>
        <button class="skip-link" id="btn-skip">手动标记为已完成 →</button>
        <button class="btn btn-primary btn-large" id="btn-next" ${idx===STEPS.length-1?'disabled':''}>下一步 ▸</button>
      </div>
    `;

    APP.editor = CodeMirror.fromTextArea(document.getElementById('sql-editor'), {
      mode: 'text/x-sql',
      theme: 'material-darker',
      lineNumbers: true,
      indentUnit: 2,
      matchBrackets: true,
      extraKeys: { 'Ctrl-Enter': runQuery, 'Cmd-Enter': runQuery },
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
        renderProgress();
        renderStepNav();
        const badge = document.querySelector('.step-badge');
        if (badge) {
          badge.classList.add('complete');
          badge.textContent = '✓ Completed';
        }
        showFeedback('correct', '✓',
          wasComplete
            ? '<strong>Correct again!</strong> The query matches the pattern. You nailed it this time too.'
            : '<strong>正确！</strong>你识别出了正确的模式。洞见已在下方揭示。你可以前往下一步。'
        );
      } else {
        showFeedback('not-matched', '🔄',
          wasComplete
            ? '<strong>The query does not match the expected pattern for this step</strong> — but you have already completed the step, so no problem.'
            : '<strong>查询运行了，但不完全是我们想要的</strong>——换一个方法试试，或查看提示（代码现在已为你解锁）。'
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
      `<strong>查询中的 SQL 错误</strong>——修正语法后重试。（错误详情在下方）`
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
      <span class="hint-code-label">💡 Sample SQL</span>
      <span class="hint-code-unlocked-tag">✓ Unlocked</span>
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
  if (window.innerWidth <= 900) {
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
    <div class="db-view-header">
      <div class="db-view-name">${tblName}</div>
      <div class="db-view-meta">
        <span><strong>${rc.toLocaleString()}</strong> rows</span>
        <span><strong>${colCount}</strong> columns</span>
      </div>
    </div>

    <div class="db-view-section-title">
      <span>📋 Schema · columns</span>
    </div>
    <table class="db-schema-table">
      <thead>
        <tr><th>Column name</th><th>Type</th><th>Attributes</th></tr>
      </thead>
      <tbody>
        ${schemaRows}
      </tbody>
    </table>

    <div class="db-view-section-title">
      <span>📊 Data view · first ${rows.length} rows</span>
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
    alert('Fill in all the fields before submitting');
    return;
  }

  APP.finalAnswers = { hypothesis: hyp, findings: fnd, recommendation: rec };
  APP.stepState[STEPS.length - 1].complete = true;

  const fullText = [hyp, fnd, rec].join(' ').toLowerCase();
  const allQueries = Object.values(APP.stepState).map(s => s.lastQuery).join(' ').toLowerCase();

  const criteria = [
    {
      title: '把旧套餐识别为一个关键驱动因素',
      detail: 'Legacy Plan 5 / Legacy Plan 10 是大部分流失的来源',
      keywords: ['legacy plan 5', 'legacy plan 10', 'legacy', 'old plan', 'plan'],
      weight: 25,
    },
    {
      title: '识别未关闭服务工单的影响',
      detail: '未关闭的工单能预测流失（2 倍）',
      keywords: ['ticket', 'service', 'support', 'open', 'complaint'],
      weight: 20,
    },
    {
      title: '识别超额模式',
      detail: '反复的超额收费导致流失',
      keywords: ['overage', 'charge', 'bill', 'usage', 'invoice'],
      weight: 15,
    },
    {
      title: '交叉对照驱动因素（风险细分群体）',
      detail: '认识到叠加的驱动因素会造成极端风险',
      keywords: ['segment', 'combin', 'together', 'both', 'compound', 'intersect'],
      weight: 10,
    },
    {
      title: '一个即时的、可操作的建议',
      detail: '有一个具体、清晰的本周行动建议',
      keywords: ['upgrade', 'offer', 'retention', 'call', 'discount', 'migrate', 'escalat', 'sla', 'reach out', 'team'],
      weight: 15,
    },
    {
      title: '数据驱动的分析（而非凭直觉）',
      detail: '有数字、百分比，以及对查询的使用',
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
  let label = '🔴 起步——回到数据';
  if (score >= 85) label = '🏆 出色的分析——可以向 CMO 演示了';
  else if (score >= 70) label = '👍 不错的分析——还缺几个要点';
  else if (score >= 50) label = '🟡 部分完成——需要更深入的调查';

  let html = `
    <div class="eval-score">
      <div class="eval-score-num">${score}<span style="font-size:24px;color:var(--text-muted);">/100</span></div>
      <div class="eval-score-label">${label}</div>
    </div>

    <div class="eval-summary-grid">
      <div class="eval-cell"><div class="eval-cell-num">${completedSteps}/${STEPS.length}</div><div class="eval-cell-label">步骤</div></div>
      <div class="eval-cell"><div class="eval-cell-num">${results.filter(r=>r.level==='hit').length}</div><div class="eval-cell-label">Full criteria</div></div>
      <div class="eval-cell"><div class="eval-cell-num">${results.filter(r=>r.level==='partial').length}</div><div class="eval-cell-label">Partial</div></div>
    </div>

    <div class="eval-criteria">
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
    <div class="ground-truth">
      <div class="ground-truth-title">⌬ The full analysis we would expect</div>
      <p><strong>Hypothesis:</strong> the rise in churn stems from a combination of three drivers, stronger in the old plans:</p>
      <ul>
        <li><strong>Old plans</strong> (<code>Legacy Plan 5</code>, <code>Legacy Plan 10</code>) — ~30% churn versus ~6% on the new plans. Only 25% of the base, but 60% of the churners.</li>
        <li><strong>Service experience</strong> — customers with 2+ open tickets churn at ~22% (2x the base).</li>
        <li><strong>Overage charges</strong> recurring (3+ months) — ~18% churn. Especially on the old plans with low data limits.</li>
      </ul>
      <p style="margin-top:12px;"><strong>Critical segment:</strong> the combination of an old plan + open tickets = ~43% churn. Needs immediate attention.</p>
      <p style="margin-top:12px;"><strong>3 immediate actions:</strong></p>
      <ul>
        <li>A retention team should call the 150-200 customers in the critical segment this week, offering a migration to the <code>Unlimited Plan</code> at a promotion.</li>
        <li>A plan-upgrade campaign for all 1,400+ active customers on the old plans.</li>
        <li>A new SLA: any ticket open more than 7 days is automatically escalated to a manager.</li>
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
  document.getElementById('btn-reset').onclick = () => {
    if (confirm('Reset the investigation? All progress will be erased.')) {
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

