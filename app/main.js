// Hearth & Ledger — hash router and event handling.
// Renders one view into #app and wires up every form and button by delegation.

import { load, addTransaction, deleteTransaction, updateBudget, addToGoal, addGoal } from "./data.js";
import {
  renderDashboard,
  renderTransactions,
  renderBudgets,
  renderGoals,
  renderReports,
} from "./views.js";

const app = document.getElementById("app");
const navLinks = [...document.querySelectorAll(".site-nav a")];

const ROUTES = {
  "/": { title: "Dashboard — Hearth & Ledger", render: renderDashboard },
  "/transactions": { title: "Transactions — Hearth & Ledger", render: renderTransactions },
  "/budgets": { title: "Budgets — Hearth & Ledger", render: renderBudgets },
  "/goals": { title: "Savings Goals — Hearth & Ledger", render: renderGoals },
  "/reports": { title: "Reports — Hearth & Ledger", render: renderReports },
};

let state = load();

// Filters for the Transactions page, kept across re-renders.
const txFilters = { category: "all", type: "all", search: "" };

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, "") || "/";
  return ROUTES[hash] ? hash : "/";
}

function render() {
  const route = currentRoute();
  const page = ROUTES[route];
  document.title = page.title;
  app.innerHTML =
    route === "/transactions" ? page.render(state, txFilters) : page.render(state);
  for (const link of navLinks) {
    link.classList.toggle("active", link.dataset.route === route);
    if (link.dataset.route === route) {
      link.setAttribute("aria-current", "page");
      // On a phone the nav scrolls sideways: keep the active page's
      // link in view instead of leaving it cut off at the edge.
      link.scrollIntoView({ block: "nearest", inline: "nearest" });
    } else link.removeAttribute("aria-current");
  }
  window.scrollTo(0, 0);
}

function formValues(form) {
  const data = new FormData(form);
  const out = {};
  for (const [key, value] of data.entries()) out[key] = value;
  return out;
}

// ---------- Forms (submit, delegated) ----------

app.addEventListener("submit", (event) => {
  const form = event.target.closest("form[data-form]");
  if (!form) return;
  event.preventDefault();

  const kind = form.dataset.form;
  const values = formValues(form);

  if (kind === "add-transaction") {
    const added = addTransaction(state, values);
    if (added) {
      form.reset();
      const dateInput = form.querySelector('input[name="date"]');
      if (dateInput) dateInput.value = "2026-11-26";
      render();
    }
    return;
  }

  if (kind === "update-budget") {
    updateBudget(state, form.dataset.category, values.budget);
    render();
    return;
  }

  if (kind === "add-funds") {
    const goal = addToGoal(state, form.dataset.goal, values.amount);
    if (goal) render();
    return;
  }

  if (kind === "add-goal") {
    const goal = addGoal(state, values);
    if (goal) {
      form.reset();
      render();
    }
  }
});

// ---------- Clicks (delete buttons, delegated) ----------

app.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  if (button.dataset.action === "delete-transaction") {
    if (deleteTransaction(state, button.dataset.id)) render();
  }
});

// ---------- Filters (input/change, delegated) ----------

app.addEventListener("input", (event) => {
  const field = event.target.closest("[data-filter]");
  if (!field) return;
  txFilters[field.dataset.filter] = field.value;
  if (field.dataset.filter === "search") {
    // Re-render the table without losing the caret: update only the list.
    render();
    const searchBox = document.getElementById("filter-search");
    if (searchBox) {
      searchBox.focus();
      searchBox.setSelectionRange(searchBox.value.length, searchBox.value.length);
    }
  }
});

app.addEventListener("change", (event) => {
  const field = event.target.closest("[data-filter]");
  if (!field) return;
  txFilters[field.dataset.filter] = field.value;
  render();
});

window.addEventListener("hashchange", render);

render();
