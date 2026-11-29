// Halaman Perencana: atur anggaran tiap kategori dan lihat dampaknya langsung.
import { fmtIDR, fmtPct, esc } from '../format.js';
import { CATEGORIES, OCTOBER_ACTUAL, INCOME } from '../data.js';
import { budgetBarRow, monthSummary } from './common.js';

function tipsFor(state, month, actual, income) {
  const tips = [];
  const over = CATEGORIES.filter((c) => (actual[c.id] || 0) > state.budgets.find((b) => b.id === c.id).budget);
  if (over.length) {
    const overBy = (c) => (actual[c.id] || 0) - state.budgets.find((b) => b.id === c.id).budget;
    const worst = [...over].sort((a, b) => overBy(b) - overBy(a))[0];
    tips.push(`<strong>${esc(worst.name)}</strong> melewati anggaran ${fmtIDR(overBy(worst))} di bulan ${month}. Coba potong satu pengeluaran kecil di kategori ini minggu depan — misalnya satu kali pesan antar.`);
  }
  const food = actual.makanan || 0;
  const foodBudget = state.budgets.find((b) => b.id === 'makanan').budget;
  if (food <= foodBudget) {
    tips.push(`Belanja makanan masih ${fmtIDR(foodBudget - food)} di bawah anggaran. Pertahankan dengan belanja pasar dua kali seminggu dan daftar belanja tertulis.`);
  }
  const saved = (actual.tabungan || 0) + (actual.darurat || 0);
  const rate = Math.round((saved / income) * 100);
  if (rate >= 20) {
    tips.push(`Tingkat tabungan ${rate}% sudah di atas patokan 20%. Sisa bulan ini ${fmtIDR(income - Object.values(actual).reduce((a, b) => a + b, 0))} bisa langsung dipindah ke dana darurat.`);
  } else {
    tips.push(`Tingkat tabungan ${rate}% masih di bawah patokan 20%. Naikkan anggaran tabungan Rp 200.000 dan kurangi hiburan sebesar itu — total anggaran tidak berubah.`);
  }
  tips.push('Tagihan yang jatuh tempo setelah tanggal 20 — listrik, cicilan motor, asuransi — sebaiknya disiapkan di minggu pertama gajian, supaya tidak berebut dengan belanja harian.');
  return tips.map((t) => `<li>${t}</li>`).join('');
}

export function renderPlanner(state) {
  const month = state.plannerMonth;
  const income = INCOME.reduce((a, b) => a + b.amount, 0);
  const isNov = month === 'nov';
  const actual = isNov ? monthSummary(state.transactions, state.budgets).actual : OCTOBER_ACTUAL;
  const totalActual = Object.values(actual).reduce((a, b) => a + b, 0);
  const totalBudget = state.budgets.reduce((a, b) => a + b.budget, 0);
  const remaining = income - totalActual;
  const saved = (actual.tabungan || 0) + (actual.darurat || 0);
  const rate = Math.round((saved / income) * 100);
  const overCount = CATEGORIES.filter((c) => (actual[c.id] || 0) > state.budgets.find((b) => b.id === c.id).budget).length;

  const rows = CATEGORIES.map((c) => {
    const b = state.budgets.find((x) => x.id === c.id);
    const a = actual[c.id] || 0;
    const bar = budgetBarRow(c, a, b.budget);
    const editor = isNov
      ? `<div class="field" style="margin-top:8px"><label for="budget-${c.id}">Anggaran ${esc(c.name)} (Rp)</label>
        <input class="amount" id="budget-${c.id}" type="number" min="0" step="50000" value="${b.budget}" data-budget-for="${c.id}"></div>`
      : `<p class="small muted" style="margin:8px 0 0">Anggaran Oktober sama dengan November; ubah di bulan November.</p>`;
    return `<div style="border-bottom:1px solid #efe9d8;padding:6px 0 12px">${bar}${editor}</div>`;
  }).join('');

  return `
  <div class="page-head">
    <h1>Perencana Anggaran Bulanan</h1>
    <p>Atur anggaran tiap kategori untuk bulan berjalan. Angka aktual dihitung dari transaksi yang tercatat,
    jadi setiap perubahan anggaran langsung terlihat pada batang dan total di bawah.</p>
  </div>

  <div class="month-tabs" role="tablist" aria-label="Pilih bulan">
    <button data-month="nov" class="${isNov ? 'active' : ''}">November 2026</button>
    <button data-month="okt" class="${!isNov ? 'active' : ''}">Oktober 2026</button>
  </div>

  <div class="stats">
    <div class="stat"><div class="label">Total anggaran</div><div class="value">${fmtIDR(totalBudget)}</div><div class="note">${isNov ? 'Bulan November 2026' : 'Bulan Oktober 2026'}</div></div>
    <div class="stat"><div class="label">Total aktual</div><div class="value">${fmtIDR(totalActual)}</div><div class="note">${fmtPct(totalActual, totalBudget)} dari anggaran</div></div>
    <div class="stat${remaining >= 0 ? ' good' : ' warn'}"><div class="label">Sisa dari pemasukan</div><div class="value">${fmtIDR(remaining)}</div><div class="note">Pemasukan ${fmtIDR(income)} dikurangi aktual</div></div>
    <div class="stat good"><div class="label">Tingkat tabungan</div><div class="value">${rate}%</div><div class="note">${overCount} kategori melewati anggaran</div></div>
  </div>

  ${isNov ? '' : '<p class="callout">Menampilkan data Oktober 2026 sebagai perbandingan. Anggaran bulan Oktober sama dengan November; pengeditan hanya berlaku untuk November.</p>'}

  <section class="card">
    <h2>Anggaran vs aktual per kategori — ${isNov ? 'November' : 'Oktober'} 2026</h2>
    <p class="sub">Ubah angka anggaran di bawah tiap batang (November saja). Total anggaran berubah seketika.</p>
    ${rows}
    <p class="chart-note">Garis hitam pada batang menandai batas anggaran. Batang merah berarti aktual sudah melewati anggaran.</p>
  </section>

  <section class="card">
    <h2>Saran untuk bulan ini</h2>
    <p class="sub">Dihitung dari angka keluarga, bukan saran umum.</p>
    <ul class="tips">${tipsFor(state, isNov ? 'November' : 'Oktober', actual, income)}</ul>
  </section>`;
}

export function mountPlanner(root, state, rerender) {
  root.querySelectorAll('[data-month]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.plannerMonth = btn.getAttribute('data-month');
      rerender();
    });
  });
  root.querySelectorAll('[data-budget-for]').forEach((input) => {
    input.addEventListener('change', () => {
      const id = input.getAttribute('data-budget-for');
      const value = Math.max(0, Math.round(Number(input.value) || 0));
      const entry = state.budgets.find((b) => b.id === id);
      if (entry) entry.budget = value;
      rerender();
    });
  });
}
