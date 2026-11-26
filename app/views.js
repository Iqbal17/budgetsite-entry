// Hearth & Ledger — page views. Each render function returns an HTML string
// for #app, built entirely from the store. All figures come from real data.

import {
  CURRENT_MONTH,
  formatMoney,
  formatDate,
  monthIncome,
  monthSpending,
  monthSaved,
  monthTransactions,
  spendingByCategory,
  remainingByCategory,
  categoryColor,
  monthLabel,
} from "./data.js";
import { donutChart, barsChart } from "./charts.js";

export function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function catDot(color) {
  return `<span class="cat-dot" style="background:${color}" aria-hidden="true"></span>`;
}

function budgetBadge(pct) {
  if (pct > 1) return `<span class="badge over">Over budget</span>`;
  if (pct >= 0.9) return `<span class="badge warn">Nearly there</span>`;
  return `<span class="badge ok">On track</span>`;
}

function barClass(pct) {
  if (pct > 1) return "progress over";
  if (pct >= 0.9) return "progress warn";
  return "progress";
}

function recentRows(state, count = 8) {
  const rows = [...state.transactions]
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, count);
  return rows
    .map(
      (t) => `<tr>
        <td>${formatDate(t.date)}</td>
        <td>${esc(t.description)}</td>
        <td>${catDot(categoryColor(state, t.category))}${esc(t.category)}</td>
        <td class="num ${t.type === "income" ? "amount-in" : "amount-out"}">${t.type === "income" ? "+" : "−"}${formatMoney(t.amount)}</td>
      </tr>`
    )
    .join("\n");
}

// ---------- Dashboard ----------

export function renderDashboard(state) {
  const income = monthIncome(state);
  const spending = monthSpending(state);
  const saved = monthSaved(state);
  const left = income - spending;
  const byCat = spendingByCategory(state).filter((r) => r.spent > 0);
  const budgets = remainingByCategory(state);
  const topGoal = [...state.goals].sort((a, b) => b.saved / b.target - a.saved / a.target)[0];
  const goalPct = topGoal ? Math.round((topGoal.saved / topGoal.target) * 100) : 0;
  const savingsRate = income > 0 ? Math.round(((income - spending) / income) * 100) : 0;

  const budgetBars = budgets
    .map(
      (b) => `<div class="budget-row">
        <div class="budget-top">
          <span class="budget-name">${catDot(b.color)}${esc(b.name)}</span>
          <span class="budget-figures">${formatMoney(b.spent)} of ${formatMoney(b.budget)}</span>
        </div>
        <div class="${barClass(b.pct)}" role="progressbar" aria-valuenow="${Math.min(100, Math.round(b.pct * 100))}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(b.name)} budget used"><span style="width:${Math.min(100, b.pct * 100).toFixed(1)}%"></span></div>
        <div class="budget-meta"><span>${formatMoney(Math.abs(b.remaining))} ${b.remaining >= 0 ? "left" : "over"}</span>${budgetBadge(b.pct)}</div>
      </div>`
    )
    .join("\n");

  const legend = byCat
    .map(
      (c) => `<li>${catDot(c.color)}${esc(c.name)}<span class="legend-amount">${formatMoney(c.spent)}</span></li>`
    )
    .join("\n");

  return `
  <section class="page-head">
    <h1>Good evening, the ledger is up to date</h1>
    <p>Here is where the household stands in ${monthLabel(CURRENT_MONTH)}: what came in, what went out, and what is left for the rest of the month.</p>
  </section>

  <section class="grid grid-4" aria-label="November summary">
    <div class="card stat-card">
      <div class="stat-label">Monthly income</div>
      <div class="stat-value income">${formatMoney(income)}</div>
      <div class="stat-sub">Two salaries plus a small refund</div>
    </div>
    <div class="card stat-card">
      <div class="stat-label">Spending</div>
      <div class="stat-value spending">${formatMoney(spending)}</div>
      <div class="stat-sub">Across ${byCat.length} categories</div>
    </div>
    <div class="card stat-card">
      <div class="stat-label">Moved to savings</div>
      <div class="stat-value saved">${formatMoney(saved)}</div>
      <div class="stat-sub">Emergency fund &amp; holiday fund</div>
    </div>
    <div class="card stat-card">
      <div class="stat-label">Left to spend</div>
      <div class="stat-value">${formatMoney(left)}</div>
      <div class="stat-sub">Savings rate ${savingsRate}% this month</div>
    </div>
  </section>

  <section class="grid grid-main mt">
    <div class="card">
      <h2>Spending by category <span class="hint">— ${monthLabel(CURRENT_MONTH)}</span></h2>
      <div class="chart-flex">
        <div class="donut">${donutChart(byCat.map((c) => ({ name: c.name, color: c.color, value: c.spent })))}</div>
        <ul class="legend">${legend}</ul>
      </div>
    </div>
    <div class="card">
      <h2>Budgets at a glance</h2>
      ${budgetBars}
      <p class="mt"><a href="#/budgets">Adjust a budget &rarr;</a></p>
    </div>
  </section>

  <section class="grid grid-main mt">
    <div class="card">
      <h2>Income vs spending — last 6 months</h2>
      ${barsChart(state.months)}
      <p class="stat-sub">Every month this half-year ended in the green. November is the strongest so far.</p>
    </div>
    <div class="card">
      <h2>Closest goal: ${esc(topGoal.name)}</h2>
      <p class="goal-amounts"><strong>${formatMoney(topGoal.saved)}</strong> saved of ${formatMoney(topGoal.target)} — ${goalPct}% there.</p>
      <div class="progress" role="progressbar" aria-valuenow="${goalPct}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(topGoal.name)} progress"><span style="width:${goalPct}%"></span></div>
      <p class="goal-deadline">Target date: ${formatDate(topGoal.deadline)}</p>
      <p>${esc(topGoal.note)}</p>
      <p><a href="#/goals">See all savings goals &rarr;</a></p>
    </div>
  </section>

  <section class="card mt">
    <h2>Recent transactions</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th></tr></thead>
        <tbody>${recentRows(state)}</tbody>
      </table>
    </div>
    <p class="mt"><a href="#/transactions">See all ${state.transactions.length} transactions &rarr;</a></p>
  </section>`;
}

// ---------- Transactions ----------

export function renderTransactions(state, filters = {}) {
  const { category = "all", type = "all", search = "" } = filters;
  const query = search.trim().toLowerCase();

  const filtered = [...state.transactions]
    .filter((t) => (category === "all" ? true : t.category === category))
    .filter((t) => (type === "all" ? true : t.type === type))
    .filter((t) => (query === "" ? true : (t.description + " " + t.category).toLowerCase().includes(query)))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

  const incomeTotal = filtered.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expenseTotal = filtered.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);

  const options = state.categories
    .map((c) => `<option value="${esc(c.name)}" ${c.name === category ? "selected" : ""}>${esc(c.name)}</option>`)
    .join("\n");

  const rows =
    filtered.length === 0
      ? `<tr><td colspan="5"><p class="empty-note">No transactions match these filters. Try clearing the search or choosing another category.</p></td></tr>`
      : filtered
          .map(
            (t) => `<tr>
          <td>${formatDate(t.date)}</td>
          <td>${esc(t.description)}</td>
          <td>${catDot(categoryColor(state, t.category))}${esc(t.category)}</td>
          <td class="num ${t.type === "income" ? "amount-in" : "amount-out"}">${t.type === "income" ? "+" : "−"}${formatMoney(t.amount)}</td>
          <td class="num"><button type="button" class="btn danger" data-action="delete-transaction" data-id="${esc(t.id)}" aria-label="Delete ${esc(t.description)}">Delete</button></td>
        </tr>`
          )
          .join("\n");

  return `
  <section class="page-head">
    <h1>Transactions</h1>
    <p>Every dollar in and out, in one place. Filter the list, add a new entry, or remove a mistake — the totals below update right away.</p>
  </section>

  <section class="card">
    <h2>Add a transaction</h2>
    <form id="add-transaction-form" data-form="add-transaction">
      <div class="form-grid">
        <div>
          <label for="tx-date">Date</label>
          <input type="date" id="tx-date" name="date" value="2026-11-26" required>
        </div>
        <div>
          <label for="tx-description">Description</label>
          <input type="text" id="tx-description" name="description" placeholder="e.g. Weekly shop — Green Valley Market" maxlength="120" required>
        </div>
        <div>
          <label for="tx-category">Category</label>
          <select id="tx-category" name="category">${options}</select>
        </div>
        <div>
          <label for="tx-amount">Amount (USD)</label>
          <input type="number" id="tx-amount" name="amount" min="0.01" step="0.01" placeholder="0.00" required>
        </div>
        <div>
          <label for="tx-type">Type</label>
          <select id="tx-type" name="type">
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>
        <div>
          <label aria-hidden="true">&nbsp;</label>
          <button type="submit" class="btn">Add transaction</button>
        </div>
      </div>
    </form>
  </section>

  <section class="card mt">
    <h2>All transactions <span class="hint">— ${filtered.length} shown</span></h2>
    <div class="toolbar" role="search">
      <div class="field wide">
        <label for="filter-search">Search</label>
        <input type="text" id="filter-search" data-filter="search" placeholder="Search description or category…" value="${esc(search)}">
      </div>
      <div class="field">
        <label for="filter-category">Category</label>
        <select id="filter-category" data-filter="category">
          <option value="all" ${category === "all" ? "selected" : ""}>All categories</option>
          ${options}
        </select>
      </div>
      <div class="field">
        <label for="filter-type">Type</label>
        <select id="filter-type" data-filter="type">
          <option value="all" ${type === "all" ? "selected" : ""}>Income &amp; expenses</option>
          <option value="income" ${type === "income" ? "selected" : ""}>Income only</option>
          <option value="expense" ${type === "expense" ? "selected" : ""}>Expenses only</option>
        </select>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th class="num"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${rows}</tbody>
        <tfoot>
          <tr><td colspan="3">Totals for the filtered list</td><td class="num amount-in">+${formatMoney(incomeTotal)}</td><td class="num amount-out">−${formatMoney(expenseTotal)}</td></tr>
        </tfoot>
      </table>
    </div>
  </section>`;
}

// ---------- Budgets ----------

export function renderBudgets(state) {
  const budgets = remainingByCategory(state);
  const totalBudgeted = budgets.reduce((s, b) => s + b.budget, 0);
  const totalSpent = budgets.reduce((s, b) => s + b.spent, 0);
  const overCount = budgets.filter((b) => b.pct > 1).length;

  const cards = budgets
    .map(
      (b) => `<article class="card budget-row-card">
        <div class="goal-head">
          <h3>${catDot(b.color)} ${esc(b.name)}</h3>
          ${budgetBadge(b.pct)}
        </div>
        <p class="budget-figures">${formatMoney(b.spent)} spent of ${formatMoney(b.budget)} budgeted</p>
        <div class="${barClass(b.pct)}" role="progressbar" aria-valuenow="${Math.min(100, Math.round(b.pct * 100))}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(b.name)} budget used"><span style="width:${Math.min(100, b.pct * 100).toFixed(1)}%"></span></div>
        <p class="budget-meta"><span>${Math.round(b.pct * 100)}% used</span><span>${formatMoney(Math.abs(b.remaining))} ${b.remaining >= 0 ? "remaining" : "over budget"}</span></p>
        <form class="inline-form" data-form="update-budget" data-category="${esc(b.name)}">
          <div class="field">
            <label for="budget-${esc(b.name)}">Monthly budget (USD)</label>
            <input type="number" id="budget-${esc(b.name)}" name="budget" min="0" step="1" value="${b.budget}" required>
          </div>
          <button type="submit" class="btn small secondary">Save budget</button>
        </form>
      </article>`
    )
    .join("\n");

  return `
  <section class="page-head">
    <h1>Budgets</h1>
    <p>Monthly spending limits for each category, set at the start of the month. ${formatMoney(totalSpent)} of ${formatMoney(totalBudgeted)} budgeted has been spent in November${overCount > 0 ? `, and ${overCount} categor${overCount === 1 ? "y is" : "ies are"} over budget` : ", and every category is still inside its limit"}.</p>
  </section>

  <section class="grid grid-2">
    ${cards}
  </section>

  <section class="card mt">
    <h2>How budgets work here</h2>
    <p>Budgets are simple guardrails, not rules carved in stone. Groceries run over most months because the family shops once a week and the month has five weekends — that is a signal to raise the grocery budget, not to skip meals. Change any amount above and it saves immediately for this month.</p>
  </section>`;
}

// ---------- Goals ----------

export function renderGoals(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);

  const cards = state.goals
    .map((g) => {
      const pct = g.target > 0 ? Math.min(100, Math.round((g.saved / g.target) * 100)) : 0;
      const toGo = Math.max(0, g.target - g.saved);
      return `<article class="card goal-card">
        <div class="goal-head">
          <h3>${esc(g.name)}</h3>
          <span class="badge ${pct >= 100 ? "ok" : "warn"}">${pct >= 100 ? "Reached" : pct + "% saved"}</span>
        </div>
        <p class="goal-amounts"><strong>${formatMoney(g.saved)}</strong> saved of ${formatMoney(g.target)}</p>
        <div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(g.name)} progress"><span style="width:${pct}%"></span></div>
        <p class="goal-deadline">${toGo > 0 ? formatMoney(toGo) + " to go · " : "Fully funded · "}${g.deadline ? "Target date: " + formatDate(g.deadline) : "No deadline set"}</p>
        ${g.note ? `<p>${esc(g.note)}</p>` : ""}
        <form class="inline-form" data-form="add-funds" data-goal="${esc(g.id)}">
          <div class="field">
            <label for="funds-${esc(g.id)}">Add funds (USD)</label>
            <input type="number" id="funds-${esc(g.id)}" name="amount" min="0.01" step="0.01" placeholder="0.00" required>
          </div>
          <button type="submit" class="btn small">Add to goal</button>
        </form>
      </article>`;
    })
    .join("\n");

  return `
  <section class="page-head">
    <h1>Savings goals</h1>
    <p>${formatMoney(totalSaved)} saved toward ${formatMoney(totalTarget)} of goals. Add money to a goal whenever there is a little left over — even small amounts move the bar.</p>
  </section>

  <section class="grid grid-3">
    ${cards}
  </section>

  <section class="card mt">
    <h2>Start a new goal</h2>
    <form id="add-goal-form" data-form="add-goal">
      <div class="form-grid">
        <div>
          <label for="goal-name">Goal name</label>
          <input type="text" id="goal-name" name="name" placeholder="e.g. New bikes for the kids" maxlength="80" required>
        </div>
        <div>
          <label for="goal-target">Target amount (USD)</label>
          <input type="number" id="goal-target" name="target" min="1" step="1" placeholder="1000" required>
        </div>
        <div>
          <label for="goal-saved">Already saved (USD) <span class="optional">— optional</span></label>
          <input type="number" id="goal-saved" name="saved" min="0" step="0.01" placeholder="0">
        </div>
        <div>
          <label for="goal-deadline">Target date <span class="optional">— optional</span></label>
          <input type="date" id="goal-deadline" name="deadline">
        </div>
        <div class="full">
          <label for="goal-note">A note to yourselves <span class="optional">— optional</span></label>
          <input type="text" id="goal-note" name="note" placeholder="Why this goal matters" maxlength="140">
        </div>
        <div class="full">
          <button type="submit" class="btn">Create goal</button>
        </div>
      </div>
    </form>
  </section>`;
}

// ---------- Reports ----------

export function renderReports(state) {
  const months = state.months.map((m) => {
    const saved = m.income - m.spending;
    const rate = m.income > 0 ? Math.round((saved / m.income) * 100) : 0;
    return { ...m, saved, rate };
  });

  const byCat = spendingByCategory(state)
    .filter((r) => r.spent > 0)
    .sort((a, b) => b.spent - a.spent);
  const totalSpent = byCat.reduce((s, c) => s + c.spent, 0);
  const biggestNonHousing = byCat.find((c) => c.name !== "Housing") || byCat[0];
  const housingRow = remainingByCategory(state).find((b) => b.name === "Housing");
  const over = remainingByCategory(state).filter((b) => b.pct > 1);
  const avgRate = Math.round(months.reduce((s, m) => s + m.rate, 0) / months.length);
  const bestMonth = [...months].sort((a, b) => b.rate - a.rate)[0];
  const firstRate = months[0].rate;
  const lastRate = months[months.length - 1].rate;
  const trend = lastRate - firstRate;

  const rows = months
    .map(
      (m) => `<tr>
        <td>${esc(m.label)}</td>
        <td class="num amount-in">${formatMoney(m.income)}</td>
        <td class="num">${formatMoney(m.spending)}</td>
        <td class="num amount-in">${formatMoney(m.saved)}</td>
        <td class="num">${m.rate}%</td>
      </tr>`
    )
    .join("\n");

  const catBars = byCat
    .map((c) => {
      const pct = totalSpent > 0 ? Math.round((c.spent / totalSpent) * 100) : 0;
      return `<div class="budget-row">
        <div class="budget-top">
          <span class="budget-name">${catDot(c.color)}${esc(c.name)}</span>
          <span class="budget-figures">${formatMoney(c.spent)} · ${pct}% of spending</span>
        </div>
        <div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(c.name)} share of spending"><span style="width:${pct}%"></span></div>
      </div>`;
    })
    .join("\n");

  const insights = [
    `<div class="insight"><strong>${esc(biggestNonHousing.name)} is the biggest cost after the mortgage.</strong> ${formatMoney(biggestNonHousing.spent)} went to ${esc(biggestNonHousing.name.toLowerCase())} in November — ${Math.round((biggestNonHousing.spent / totalSpent) * 100)}% of all spending. Housing alone is ${formatMoney(housingRow.spent)}, so the two together decide how the month ends.</div>`,
    over.length > 0
      ? `<div class="insight"><strong>${over.map((b) => esc(b.name)).join(" and ")} ${over.length === 1 ? "is" : "are"} over budget.</strong> ${over.map((b) => `${esc(b.name)} is ${formatMoney(Math.abs(b.remaining))} over its ${formatMoney(b.budget)} limit`).join("; ")}. Raising the limit to match real spending is more honest than pretending the month was cheaper.</div>`
      : `<div class="insight"><strong>Every category stayed inside its budget in November.</strong> That is the first clean month in the last six — worth keeping up.</div>`,
    `<div class="insight"><strong>The savings rate is ${trend >= 0 ? "climbing" : "slipping"}.</strong> It moved from ${firstRate}% in June to ${lastRate}% in November (average ${avgRate}%), and ${esc(bestMonth.label)} was the strongest month at ${bestMonth.rate}%. Keeping November's pace for a full year would put away about ${formatMoney(months[months.length - 1].saved * 12)}.</div>`,
  ].join("\n");

  return `
  <section class="page-head">
    <h1>Reports</h1>
    <p>Six months of household money, side by side. The point is not the numbers themselves — it is spotting the pattern early enough to change it.</p>
  </section>

  <section class="card">
    <h2>Month by month</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Month</th><th class="num">Income</th><th class="num">Spending</th><th class="num">Saved</th><th class="num">Savings rate</th></tr></thead>
        <tbody>${rows}</tbody>
        <tfoot>
          <tr>
            <td>6-month average</td>
            <td class="num">${formatMoney(Math.round(months.reduce((s, m) => s + m.income, 0) / months.length))}</td>
            <td class="num">${formatMoney(Math.round(months.reduce((s, m) => s + m.spending, 0) / months.length))}</td>
            <td class="num">${formatMoney(Math.round(months.reduce((s, m) => s + m.saved, 0) / months.length))}</td>
            <td class="num">${avgRate}%</td>
          </tr>
        </tfoot>
      </table>
    </div>
  </section>

  <section class="grid grid-2 mt">
    <div class="card">
      <h2>Where November's money went</h2>
      ${catBars}
    </div>
    <div class="card">
      <h2>What the numbers say</h2>
      ${insights}
    </div>
  </section>`;
}
