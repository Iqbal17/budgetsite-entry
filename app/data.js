// Hearth & Ledger — seed data and local store.
// All figures are the household's own November 2026 records, in USD.

export const CURRENT_MONTH = "2026-11";

export const CATEGORIES = [
  { name: "Housing", budget: 1450, color: "#1d4d38" },
  { name: "Groceries", budget: 650, color: "#2f6f8f" },
  { name: "Utilities", budget: 280, color: "#e9a13b" },
  { name: "Transport", budget: 320, color: "#7a5c2e" },
  { name: "Dining Out", budget: 220, color: "#b3402e" },
  { name: "Entertainment", budget: 150, color: "#7c5aa0" },
  { name: "Health", budget: 180, color: "#3d8b6f" },
  { name: "Kids & Family", budget: 300, color: "#c96a8b" },
  { name: "Savings", budget: 700, color: "#27654a" },
  { name: "Other", budget: 120, color: "#8a8a7a" },
];

export const MONTHS = [
  { month: "2026-06", label: "Jun 2026", income: 5780, spending: 4460 },
  { month: "2026-07", label: "Jul 2026", income: 5820, spending: 4710 },
  { month: "2026-08", label: "Aug 2026", income: 5795, spending: 4390 },
  { month: "2026-09", label: "Sep 2026", income: 5840, spending: 4625 },
  { month: "2026-10", label: "Oct 2026", income: 5860, spending: 4580 },
  { month: "2026-11", label: "Nov 2026", income: 5885, spending: 4068.63 },
];

export const TRANSACTIONS = [
  { id: "t01", date: "2026-11-01", description: "Salary — Maya (teacher)", category: "Other", amount: 2950, type: "income" },
  { id: "t02", date: "2026-11-01", description: "Salary — Daniel (electrician)", category: "Other", amount: 2900, type: "income" },
  { id: "t03", date: "2026-11-01", description: "Mortgage payment", category: "Housing", amount: 1450, type: "expense" },
  { id: "t04", date: "2026-11-02", description: "Weekly shop — Green Valley Market", category: "Groceries", amount: 148.6, type: "expense" },
  { id: "t05", date: "2026-11-03", description: "Electricity bill", category: "Utilities", amount: 132.4, type: "expense" },
  { id: "t06", date: "2026-11-03", description: "Fuel — Shell station", category: "Transport", amount: 52.0, type: "expense" },
  { id: "t07", date: "2026-11-04", description: "School lunches — Leo & Nora", category: "Kids & Family", amount: 64.0, type: "expense" },
  { id: "t08", date: "2026-11-05", description: "Dinner — Bella Italia", category: "Dining Out", amount: 68.5, type: "expense" },
  { id: "t09", date: "2026-11-06", description: "Pharmacy — cold medicine", category: "Health", amount: 28.9, type: "expense" },
  { id: "t10", date: "2026-11-07", description: "Transfer to Emergency Fund", category: "Savings", amount: 400, type: "expense" },
  { id: "t11", date: "2026-11-08", description: "Weekly shop — Green Valley Market", category: "Groceries", amount: 162.3, type: "expense" },
  { id: "t12", date: "2026-11-09", description: "Internet & phone bill", category: "Utilities", amount: 89.0, type: "expense" },
  { id: "t13", date: "2026-11-10", description: "Bus passes — November", category: "Transport", amount: 96.0, type: "expense" },
  { id: "t14", date: "2026-11-11", description: "Cinema night — family of four", category: "Entertainment", amount: 54.0, type: "expense" },
  { id: "t15", date: "2026-11-12", description: "Dentist check-up — Maya", category: "Health", amount: 95.0, type: "expense" },
  { id: "t16", date: "2026-11-13", description: "Takeaway pizza night", category: "Dining Out", amount: 42.75, type: "expense" },
  { id: "t17", date: "2026-11-14", description: "Weekly shop — Green Valley Market", category: "Groceries", amount: 139.9, type: "expense" },
  { id: "t18", date: "2026-11-15", description: "Kids' swimming lessons", category: "Kids & Family", amount: 85.0, type: "expense" },
  { id: "t19", date: "2026-11-16", description: "Fuel — Shell station", category: "Transport", amount: 48.5, type: "expense" },
  { id: "t20", date: "2026-11-17", description: "Water bill", category: "Utilities", amount: 46.2, type: "expense" },
  { id: "t21", date: "2026-11-18", description: "Streaming subscriptions", category: "Entertainment", amount: 29.98, type: "expense" },
  { id: "t22", date: "2026-11-19", description: "Birthday gift — Grandma", category: "Other", amount: 45.0, type: "expense" },
  { id: "t23", date: "2026-11-20", description: "Weekly shop — Green Valley Market", category: "Groceries", amount: 155.4, type: "expense" },
  { id: "t24", date: "2026-11-21", description: "Lunch out — Riverside Cafe", category: "Dining Out", amount: 51.2, type: "expense" },
  { id: "t25", date: "2026-11-22", description: "New school shoes — Leo", category: "Kids & Family", amount: 72.0, type: "expense" },
  { id: "t26", date: "2026-11-23", description: "Transfer to Family Holiday fund", category: "Savings", amount: 300, type: "expense" },
  { id: "t27", date: "2026-11-24", description: "Fuel — Shell station", category: "Transport", amount: 44.8, type: "expense" },
  { id: "t28", date: "2026-11-25", description: "Weekly shop — Green Valley Market", category: "Groceries", amount: 128.7, type: "expense" },
  { id: "t29", date: "2026-11-26", description: "Board games — family game night", category: "Entertainment", amount: 38.5, type: "expense" },
  { id: "t30", date: "2026-11-26", description: "Refund — returned jacket", category: "Other", amount: 35.0, type: "income" },
];

export const GOALS = [
  {
    id: "g1",
    name: "Emergency Fund",
    target: 10000,
    saved: 6250,
    deadline: "2027-06-30",
    note: "Six months of essential expenses, kept in a separate savings account.",
  },
  {
    id: "g2",
    name: "Family Holiday",
    target: 2400,
    saved: 1480,
    deadline: "2027-04-15",
    note: "A week by the coast next spring — flights, a cottage, and ice cream money.",
  },
  {
    id: "g3",
    name: "New Washing Machine",
    target: 900,
    saved: 340,
    deadline: "2027-01-31",
    note: "The old one leaks. Replacing it before it floods the laundry room.",
  },
];

const STORAGE_KEY = "hearth-ledger-v1";

function seedState() {
  return {
    categories: CATEGORIES.map((c) => ({ ...c })),
    months: MONTHS.map((m) => ({ ...m })),
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    goals: GOALS.map((g) => ({ ...g })),
  };
}

export function load() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions) && Array.isArray(parsed.categories)) {
        return parsed;
      }
    }
  } catch (err) {
    // Corrupt or unavailable storage: fall back to the seed data.
  }
  const fresh = seedState();
  save(fresh);
  return fresh;
}

export function save(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    // Storage full or blocked (private mode): the app keeps working in memory.
  }
}

export function resetToSeed() {
  const fresh = seedState();
  save(fresh);
  return fresh;
}

function nextId(state) {
  const max = state.transactions.reduce((acc, t) => {
    const n = parseInt(String(t.id).replace(/\D/g, ""), 10);
    return Number.isFinite(n) && n > acc ? n : acc;
  }, 0);
  return "t" + String(max + 1).padStart(2, "0");
}

export function addTransaction(state, entry) {
  const amount = Math.abs(Number(entry.amount));
  if (!entry.description || !Number.isFinite(amount) || amount <= 0) return null;
  const tx = {
    id: nextId(state),
    date: entry.date || CURRENT_MONTH + "-26",
    description: entry.description.trim(),
    category: entry.category || "Other",
    amount: Math.round(amount * 100) / 100,
    type: entry.type === "income" ? "income" : "expense",
  };
  state.transactions.push(tx);
  state.transactions.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  save(state);
  return tx;
}

export function deleteTransaction(state, id) {
  const before = state.transactions.length;
  state.transactions = state.transactions.filter((t) => t.id !== id);
  if (state.transactions.length !== before) save(state);
  return state.transactions.length !== before;
}

export function updateBudget(state, categoryName, newBudget) {
  const budget = Math.max(0, Math.round(Number(newBudget) * 100) / 100);
  if (!Number.isFinite(budget)) return false;
  const cat = state.categories.find((c) => c.name === categoryName);
  if (!cat) return false;
  cat.budget = budget;
  save(state);
  return true;
}

export function addToGoal(state, goalId, amount) {
  const value = Math.round(Math.abs(Number(amount)) * 100) / 100;
  if (!Number.isFinite(value) || value <= 0) return null;
  const goal = state.goals.find((g) => g.id === goalId);
  if (!goal) return null;
  goal.saved = Math.round((goal.saved + value) * 100) / 100;
  save(state);
  return goal;
}

export function addGoal(state, entry) {
  const target = Math.round(Math.abs(Number(entry.target)) * 100) / 100;
  if (!entry.name || !Number.isFinite(target) || target <= 0) return null;
  const goal = {
    id: "g" + Date.now().toString(36),
    name: entry.name.trim(),
    target,
    saved: Math.round(Math.abs(Number(entry.saved) || 0) * 100) / 100,
    deadline: entry.deadline || "",
    note: (entry.note || "").trim(),
  };
  state.goals.push(goal);
  save(state);
  return goal;
}

// ---------- Summary helpers (current month: November 2026) ----------

export function monthTransactions(state, month = CURRENT_MONTH) {
  return state.transactions.filter((t) => t.date.startsWith(month));
}

export function monthIncome(state, month = CURRENT_MONTH) {
  return monthTransactions(state, month)
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
}

export function monthSpending(state, month = CURRENT_MONTH) {
  return monthTransactions(state, month)
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
}

export function monthSaved(state, month = CURRENT_MONTH) {
  return monthTransactions(state, month)
    .filter((t) => t.type === "expense" && t.category === "Savings")
    .reduce((sum, t) => sum + t.amount, 0);
}

export function totalBudget(state) {
  return state.categories.reduce((sum, c) => sum + c.budget, 0);
}

export function spendingByCategory(state, month = CURRENT_MONTH) {
  const map = new Map(state.categories.map((c) => [c.name, 0]));
  for (const t of monthTransactions(state, month)) {
    if (t.type !== "expense") continue;
    map.set(t.category, (map.get(t.category) || 0) + t.amount);
  }
  return state.categories.map((c) => ({
    name: c.name,
    color: c.color,
    budget: c.budget,
    spent: Math.round((map.get(c.name) || 0) * 100) / 100,
  }));
}

export function remainingByCategory(state, month = CURRENT_MONTH) {
  return spendingByCategory(state, month).map((row) => ({
    ...row,
    remaining: Math.round((row.budget - row.spent) * 100) / 100,
    pct: row.budget > 0 ? row.spent / row.budget : 0,
  }));
}

export function categoryColor(state, name) {
  const cat = state.categories.find((c) => c.name === name);
  return cat ? cat.color : "#8a8a7a";
}

export function formatMoney(value) {
  return Number(value).toLocaleString("en-US", { style: "currency", currency: "USD" });
}

export function formatDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[m - 1]} ${d}, ${y}`;
}

export function monthLabel(monthKey) {
  const found = MONTHS.find((m) => m.month === monthKey);
  if (found) return found.label;
  const [y, m] = monthKey.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${months[m - 1]} ${y}`;
}
