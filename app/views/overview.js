// Halaman Ringkasan: gambaran bulan berjalan dalam sekali lihat.
import { fmtIDR, fmtPct, fmtDate, esc } from '../format.js';
import { HOUSEHOLD, INCOME, CATEGORIES, TREND } from '../data.js';
import { donutSVG, lineChartSVG } from '../charts.js';
import { catPill, budgetBarRow, statCard, monthSummary } from './common.js';

export function renderOverview(state) {
  const income = INCOME.reduce((a, b) => a + b.amount, 0);
  const { actual, totalActual, totalBudget } = monthSummary(state.transactions, state.budgets);
  const remaining = income - totalActual;
  const saved = (actual.tabungan || 0) + (actual.darurat || 0);
  const rate = Math.round((saved / income) * 100);

  const parts = CATEGORIES.map((c) => ({ label: c.name, value: actual[c.id] || 0, color: c.color }));
  const legend = parts.map((p) =>
    `<li><span><span class="swatch" style="background:${p.color}"></span>${esc(p.label)}</span><span class="amt">${fmtIDR(p.value)}</span></li>`).join('');

  const topBars = [...CATEGORIES]
    .sort((a, b) => (actual[b.id] || 0) - (actual[a.id] || 0))
    .slice(0, 5)
    .map((c) => budgetBarRow(c, actual[c.id] || 0, state.budgets.find((b) => b.id === c.id).budget))
    .join('');

  const dueSoon = state.bills.filter((b) => !b.paid)
    .map((b) => `<div class="kv"><span>${esc(b.name)} · jatuh tempo ${fmtDate(b.due)}</span><b>${fmtIDR(b.amount)}</b></div>`).join('');

  const goalPreview = state.goals.slice(0, 2).map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    return `<div class="kv"><span>${esc(g.name)}</span><b>${pct}% · ${fmtIDR(g.saved)} dari ${fmtIDR(g.target)}</b></div>`;
  }).join('');

  const recent = [...state.transactions]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 6)
    .map((t) => `<tr><td>${fmtDate(t.date)}</td><td>${esc(t.desc)}</td><td class="hide-phone">${catPill(t.cat)}</td><td class="num">${fmtIDR(t.amount)}</td></tr>`)
    .join('');

  const incomeRows = INCOME.map((i) =>
    `<div class="kv"><span>${esc(i.source)}</span><b>${fmtIDR(i.amount)}</b></div>`).join('');

  return `
  <div class="page-head">
    <h1>Ringkasan Anggaran — ${esc(HOUSEHOLD.monthLabel)}</h1>
    <p>${esc(HOUSEHOLD.name)} · ${esc(HOUSEHOLD.city)} · ${esc(HOUSEHOLD.members)}.
    Pemasukan bulan ini ${fmtIDR(income)}; pengeluaran tercatat ${fmtIDR(totalActual)} dari anggaran ${fmtIDR(totalBudget)}.</p>
  </div>

  <div class="stats">
    ${statCard('Pemasukan', fmtIDR(income), '3 sumber: dua gaji + usaha sampingan', 'accent')}
    ${statCard('Pengeluaran', fmtIDR(totalActual), fmtPct(totalActual, totalBudget) + ' dari anggaran ' + fmtIDR(totalBudget))}
    ${statCard('Sisa bulan ini', fmtIDR(remaining), remaining >= 0 ? 'Masih di bawah pemasukan' : 'Melebihi pemasukan!', remaining >= 0 ? 'good' : 'warn')}
    ${statCard('Tingkat tabungan', rate + '%', fmtIDR(saved) + ' disisihkan untuk tabungan & dana darurat', 'good')}
  </div>

  <div class="grid-2">
    <section class="card">
      <h2>Ke mana uang pergi?</h2>
      <p class="sub">Pembagian pengeluaran November 2026 per kategori, dihitung dari ${state.transactions.length} transaksi.</p>
      <div class="split">
        ${donutSVG(parts, 200)}
        <ul class="legend">${legend}</ul>
      </div>
    </section>
    <section class="card">
      <h2>Lima pengeluaran terbesar</h2>
      <p class="sub">Anggaran vs aktual. Batang merah berarti melewati anggaran; garis hitam menandai batas anggaran.</p>
      ${topBars}
      <p class="chart-note"><a href="#/perencana">Buka Perencana</a> untuk mengubah anggaran tiap kategori.</p>
    </section>
  </div>

  <section class="card">
    <h2>Tren pengeluaran enam bulan</h2>
    <p class="sub">Total pengeluaran Juni–November 2026. November naik Rp 280.000 dari Oktober, terutama karena servis motor dan hiburan keluarga.</p>
    ${lineChartSVG(TREND, 900, 260)}
  </section>

  <div class="grid-2">
    <section class="card">
      <h2>Pemasukan bulan ini</h2>
      <p class="sub">Tiga sumber pemasukan keluarga.</p>
      ${incomeRows}
      <div class="kv"><span><strong>Total pemasukan</strong></span><b>${fmtIDR(income)}</b></div>
      <h2 style="margin-top:18px">Tagihan yang belum dibayar</h2>
      <p class="sub">Dua tagihan menanti sebelum akhir bulan.</p>
      ${dueSoon}
      <p class="chart-note"><a href="#/tagihan">Lihat semua tagihan</a></p>
    </section>
    <section class="card">
      <h2>Transaksi terbaru</h2>
      <p class="sub">Enam transaksi terakhir di bulan November.</p>
      <table class="data">
        <thead><tr><th>Tanggal</th><th>Keterangan</th><th class="hide-phone">Kategori</th><th class="num">Jumlah</th></tr></thead>
        <tbody>${recent}</tbody>
      </table>
      <p class="chart-note"><a href="#/transaksi">Cari dan saring semua ${state.transactions.length} transaksi</a></p>
      <h2 style="margin-top:18px">Tujuan tabungan</h2>
      <p class="sub">Dua tujuan terdekat dengan targetnya.</p>
      ${goalPreview}
      <p class="chart-note"><a href="#/tujuan">Lihat semua tujuan &amp; tambah dana</a></p>
    </section>
  </div>`;
}
