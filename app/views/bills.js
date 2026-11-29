// Halaman Tagihan: tagihan rutin bulanan, jatuh tempo, dan status bayar.
import { fmtIDR, fmtDate, esc } from '../format.js';

export function renderBills(state) {
  const total = state.bills.reduce((a, b) => a + b.amount, 0);
  const paid = state.bills.filter((b) => b.paid).reduce((a, b) => a + b.amount, 0);
  const unpaid = total - paid;
  const unpaidCount = state.bills.filter((b) => !b.paid).length;

  const rows = [...state.bills]
    .sort((a, b) => (a.due < b.due ? -1 : 1))
    .map((b, i) => `<tr>
      <td>${esc(b.name)}</td>
      <td class="hide-phone">${fmtDate(b.due)}</td>
      <td class="num">${fmtIDR(b.amount)}</td>
      <td>${b.paid ? '<span class="pill paid">Lunas</span>' : '<span class="pill due">Menunggu</span>'}</td>
      <td>${b.paid
        ? `<button class="small ghost" data-bill="${i}" data-paid="0">Batalkan lunas</button>`
        : `<button class="small" data-bill="${i}" data-paid="1">Tandai lunas</button>`}</td>
    </tr>`).join('');

  return `
  <div class="page-head">
    <h1>Tagihan Rutin November 2026</h1>
    <p>Sepuluh tagihan tetap keluarga setiap bulan. Tagihan yang sudah dibayar tercatat juga sebagai transaksi,
    jadi angkanya cocok dengan halaman Transaksi.</p>
  </div>

  <div class="stats">
    <div class="stat"><div class="label">Total tagihan</div><div class="value">${fmtIDR(total)}</div><div class="note">${state.bills.length} tagihan bulan ini</div></div>
    <div class="stat good"><div class="label">Sudah dibayar</div><div class="value">${fmtIDR(paid)}</div><div class="note">${state.bills.length - unpaidCount} dari ${state.bills.length} tagihan</div></div>
    <div class="stat${unpaidCount ? ' warn' : ' good'}"><div class="label">Belum dibayar</div><div class="value">${fmtIDR(unpaid)}</div><div class="note">${unpaidCount ? unpaidCount + ' tagihan menanti' : 'Semua tagihan lunas'}</div></div>
    <div class="stat accent"><div class="label">Tagihan berikutnya</div><div class="value small">${unpaidCount ? esc(state.bills.filter((b) => !b.paid).sort((a, b) => (a.due < b.due ? -1 : 1))[0].name) : '—'}</div><div class="note">${unpaidCount ? 'Jatuh tempo ' + fmtDate(state.bills.filter((b) => !b.paid).sort((a, b) => (a.due < b.due ? -1 : 1))[0].due) : 'Tidak ada tagihan menanti'}</div></div>
  </div>

  ${unpaidCount ? `<p class="callout">Sisa tagihan ${fmtIDR(unpaid)} — cicilan motor ${fmtIDR(1150000)} dan asuransi jiwa ${fmtIDR(620000)} — jatuh tempo sebelum 28 November. Siapkan dari sisa anggaran bulan ini.</p>` : '<p class="callout good">Semua tagihan November sudah lunas. Bulan ini tidak ada kewajiban yang tertunda.</p>'}

  <section class="card">
    <h2>Daftar tagihan</h2>
    <p class="sub">Urut berdasarkan tanggal jatuh tempo. Tombol “Tandai lunas” mengubah status dan total di atas.</p>
    <table class="data">
      <thead><tr><th>Tagihan</th><th class="hide-phone">Jatuh tempo</th><th class="num">Jumlah</th><th>Status</th><th>Aksi</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr class="total"><td colspan="2">Total</td><td class="num">${fmtIDR(total)}</td><td colspan="2"></td></tr></tfoot>
    </table>
  </section>`;
}

export function mountBills(root, state, rerender) {
  root.querySelectorAll('[data-bill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sorted = [...state.bills].sort((a, b) => (a.due < b.due ? -1 : 1));
      const bill = sorted[Number(btn.getAttribute('data-bill'))];
      if (bill) bill.paid = btn.getAttribute('data-paid') === '1';
      rerender();
    });
  });
}
