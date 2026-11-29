// Potongan tampilan yang dipakai beberapa halaman.
import { fmtIDR, esc } from '../format.js';
import { CATEGORIES } from '../data.js';

export function catById(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, name: id, color: '#888888' };
}

export function catPill(id) {
  const c = catById(id);
  return `<span class="pill cat"><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${c.color};margin-right:6px"></span>${esc(c.name)}</span>`;
}

// Satu baris anggaran vs aktual: batang aktual, garis anggaran, angka dan status.
export function budgetBarRow(cat, actual, budget) {
  const pct = budget ? (actual / budget) * 100 : 0;
  const over = actual > budget;
  const width = Math.min(pct, 100);
  const mark = Math.min(100, 100);
  const status = over
    ? `<span class="over-tag">Lebih ${fmtIDR(actual - budget)}</span>`
    : `<span class="under-tag">Sisa ${fmtIDR(budget - actual)}</span>`;
  return `<div class="bar-row">
    <div class="cat-name"><span class="dot" style="background:${cat.color}"></span>${esc(cat.name)}</div>
    <div class="bar-track"><div class="bar-fill${over ? ' over' : ''}" style="width:${width.toFixed(1)}%"></div><div class="bar-budget-mark" style="left:${mark}%"></div></div>
    <div class="bar-numbers">${fmtIDR(actual)} / ${fmtIDR(budget)}<br><span class="pct">${Math.round(pct)}%</span> · ${status}</div>
  </div>`;
}

export function statCard(label, value, note, tone) {
  return `<div class="stat${tone ? ' ' + tone : ''}">
    <div class="label">${esc(label)}</div>
    <div class="value">${value}</div>
    <div class="note">${note}</div>
  </div>`;
}

export function monthSummary(transactions, budgets) {
  const actual = {};
  for (const c of CATEGORIES) actual[c.id] = 0;
  for (const t of transactions) actual[t.cat] = (actual[t.cat] || 0) + t.amount;
  const totalActual = Object.values(actual).reduce((a, b) => a + b, 0);
  const totalBudget = budgets.reduce((a, b) => a + b.budget, 0);
  return { actual, totalActual, totalBudget };
}
