// Hearth & Ledger — hand-rolled SVG charts. No libraries, no network.
// Both functions are pure: they take plain data and return an SVG string.

export function moneyShort(value) {
  if (value >= 1000) return "$" + (value / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  return "$" + Math.round(value);
}

// Donut of spending by category.
// parts: [{ name, color, value }] — entries with value 0 are skipped.
export function donutChart(parts) {
  const items = parts.filter((p) => p.value > 0);
  const total = items.reduce((sum, p) => sum + p.value, 0);
  if (items.length === 0 || total <= 0) {
    return `<svg class="chart" viewBox="0 0 200 200" role="img" aria-label="No spending recorded yet">
      <title>No spending recorded yet</title>
      <circle cx="100" cy="100" r="70" fill="none" stroke="#dcebe1" stroke-width="34"></circle>
      <text x="100" y="104" text-anchor="middle" font-size="13" fill="#55655d">No data</text>
    </svg>`;
  }

  const cx = 100;
  const cy = 100;
  const r = 70;
  const stroke = 34;
  const circumference = 2 * Math.PI * r;
  let offset = 0;

  const arcs = items
    .map((p) => {
      const frac = p.value / total;
      const len = Math.max(frac * circumference - 1.5, 0.5);
      const dash = `${len.toFixed(2)} ${(circumference - len).toFixed(2)}`;
      const dashOffset = (-offset * circumference).toFixed(2);
      offset += frac;
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.color}" stroke-width="${stroke}" stroke-dasharray="${dash}" stroke-dashoffset="${dashOffset}"><title>${p.name}: $${p.value.toLocaleString("en-US", { maximumFractionDigits: 2 })} (${Math.round(frac * 100)}% of spending)</title></circle>`;
    })
    .join("\n      ");

  return `<svg class="chart" viewBox="0 0 200 200" role="img" aria-label="Donut chart of spending by category, total ${moneyShort(total)}">
    <title>Spending by category — total ${moneyShort(total)}</title>
    <g transform="rotate(-90 100 100)">
      ${arcs}
    </g>
    <text x="100" y="96" text-anchor="middle" font-size="11" fill="#55655d">Spent in Nov</text>
    <text x="100" y="116" text-anchor="middle" font-size="17" font-weight="700" fill="#14382a">${moneyShort(total)}</text>
  </svg>`;
}

// Grouped vertical bars: monthly income vs spending.
// series: [{ label, income, spending }]
export function barsChart(series) {
  const width = 640;
  const height = 260;
  const padLeft = 52;
  const padRight = 12;
  const padTop = 16;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxValue = Math.max(1000, ...series.flatMap((s) => [s.income, s.spending]));
  const niceMax = Math.ceil(maxValue / 2000) * 2000;
  const y = (v) => padTop + plotH - (v / niceMax) * plotH;

  const gridLines = [0, 0.25, 0.5, 0.75, 1]
    .map((f) => {
      const gy = padTop + plotH * (1 - f);
      const val = Math.round(niceMax * f);
      return `<line x1="${padLeft}" y1="${gy}" x2="${width - padRight}" y2="${gy}" stroke="#e3dcc9" stroke-width="1"></line>
      <text x="${padLeft - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#55655d">${moneyShort(val)}</text>`;
    })
    .join("\n      ");

  const slot = plotW / series.length;
  const barW = Math.min(30, slot / 3.4);

  const bars = series
    .map((s, i) => {
      const cx = padLeft + slot * i + slot / 2;
      const incomeH = Math.max((s.income / niceMax) * plotH, 1);
      const spendH = Math.max((s.spending / niceMax) * plotH, 1);
      return `<g>
        <rect x="${(cx - barW - 3).toFixed(1)}" y="${y(s.income).toFixed(1)}" width="${barW}" height="${incomeH.toFixed(1)}" rx="3" fill="#27654a"><title>${s.label} income: $${s.income.toLocaleString("en-US")}</title></rect>
        <rect x="${(cx + 3).toFixed(1)}" y="${y(s.spending).toFixed(1)}" width="${barW}" height="${spendH.toFixed(1)}" rx="3" fill="#e9a13b"><title>${s.label} spending: $${s.spending.toLocaleString("en-US")}</title></rect>
        <text x="${cx.toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="12" fill="#22302a">${s.label}</text>
      </g>`;
    })
    .join("\n      ");

  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart comparing monthly income and spending over the last six months">
    <title>Income vs spending, June to November 2026</title>
    ${gridLines}
    ${bars}
    <g font-size="12" fill="#22302a">
      <rect x="${padLeft}" y="2" width="12" height="12" rx="3" fill="#27654a"></rect>
      <text x="${padLeft + 17}" y="12">Income</text>
      <rect x="${padLeft + 90}" y="2" width="12" height="12" rx="3" fill="#e9a13b"></rect>
      <text x="${padLeft + 107}" y="12">Spending</text>
    </g>
  </svg>`;
}
