# budgetsite-entry

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Iqbal17/budgetsite-entry/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Iqbal17/budgetsite-entry/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Hearth & Ledger is a household budget planner that runs entirely in your browser: track income and spending across categories, set monthly budgets, save toward family goals, and read six months of reports — with real figures, working forms, and charts, on desktop and on a phone, with no network requests. Your data stays on your own device.

## Run it

```sh
python3 -m http.server 8080 --directory app
# then open http://localhost:8080
```

To package the entry the way make.fun grades it:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## What's inside

- `app/` — the site itself, plain static files: `index.html`, `style.css`, `data.js` (seed data and store), `charts.js` (SVG charts), `views.js` (the five pages), `main.js` (hash router and event handling)
- `screenshots/` — four real renders of the site running: dashboard, transactions, budgets, and savings goals on a phone
- `main.ts` — the program that hands the site in: it copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's library
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

---

<sub>Entered on [make.fun](https://make.fun/?ref=sjc4apwe&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
