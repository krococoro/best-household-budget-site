// Halaman Transaksi: cari, saring, urutkan, dan tambah transaksi baru.
import { fmtIDR, fmtDate, esc } from '../format.js';
import { CATEGORIES } from '../data.js';
import { catPill, catById } from './common.js';

function filteredTransactions(state) {
  const q = state.txQuery.trim().toLowerCase();
  let list = [...state.transactions];
  if (state.txCat !== 'semua') list = list.filter((t) => t.cat === state.txCat);
  if (q) list = list.filter((t) => t.desc.toLowerCase().includes(q));
  const dir = state.txSortDir === 'asc' ? 1 : -1;
  if (state.txSort === 'date') list.sort((a, b) => (a.date < b.date ? -1 : 1) * dir);
  if (state.txSort === 'amount') list.sort((a, b) => (a.amount - b.amount) * dir);
  return list;
}

export function renderTransactions(state) {
  const list = filteredTransactions(state);
  const total = list.reduce((a, t) => a + t.amount, 0);
  const options = CATEGORIES.map((c) =>
    `<option value="${c.id}"${state.txCat === c.id ? ' selected' : ''}>${esc(c.name)}</option>`).join('');

  const rows = list.map((t) => `<tr>
    <td>${fmtDate(t.date)}</td>
    <td>${esc(t.desc)}</td>
    <td class="hide-phone">${catPill(t.cat)}</td>
    <td class="num">${fmtIDR(t.amount)}</td>
  </tr>`).join('');

  return `
  <div class="page-head">
    <h1>Transaksi November 2026</h1>
    <p>Semua ${state.transactions.length} pengeluaran tercatat di sini. Cari berdasarkan keterangan,
    saring per kategori, urutkan, atau tambah transaksi baru — total di bawah tabel ikut berubah.</p>
  </div>

  <section class="card">
    <div class="controls">
      <div class="field">
        <label for="tx-search">Cari keterangan</label>
        <input id="tx-search" type="search" placeholder="mis. pasar, bensin, listrik" value="${esc(state.txQuery)}">
      </div>
      <div class="field">
        <label for="tx-cat">Kategori</label>
        <select id="tx-cat">
          <option value="semua"${state.txCat === 'semua' ? ' selected' : ''}>Semua kategori</option>
          ${options}
        </select>
      </div>
      <div class="field">
        <label for="tx-sort">Urutkan</label>
        <select id="tx-sort">
          <option value="date-desc"${state.txSort === 'date' && state.txSortDir === 'desc' ? ' selected' : ''}>Tanggal · terbaru</option>
          <option value="date-asc"${state.txSort === 'date' && state.txSortDir === 'asc' ? ' selected' : ''}>Tanggal · terlama</option>
          <option value="amount-desc"${state.txSort === 'amount' && state.txSortDir === 'desc' ? ' selected' : ''}>Jumlah · terbesar</option>
          <option value="amount-asc"${state.txSort === 'amount' && state.txSortDir === 'asc' ? ' selected' : ''}>Jumlah · terkecil</option>
        </select>
      </div>
    </div>
    <p class="small muted">Menampilkan ${list.length} dari ${state.transactions.length} transaksi · Total yang tampil: <strong>${fmtIDR(total)}</strong></p>
    <table class="data">
      <thead><tr><th>Tanggal</th><th>Keterangan</th><th class="hide-phone">Kategori</th><th class="num">Jumlah</th></tr></thead>
      <tbody>${rows || '<tr><td colspan="4" class="center muted">Tidak ada transaksi yang cocok.</td></tr>'}</tbody>
      <tfoot><tr class="total"><td colspan="3">Total yang tampil</td><td class="num">${fmtIDR(total)}</td></tr></tfoot>
    </table>
  </section>

  <section class="card">
    <h2>Tambah transaksi</h2>
    <p class="sub">Transaksi baru langsung masuk ke daftar, ke total kategori, dan ke halaman Ringkasan.</p>
    <form id="tx-add">
      <div class="controls">
        <div class="field">
          <label for="tx-date">Tanggal</label>
          <input id="tx-date" type="date" value="2026-11-30" required>
        </div>
        <div class="field">
          <label for="tx-desc">Keterangan</label>
          <input id="tx-desc" type="text" placeholder="mis. Belanja pasar" maxlength="60" required>
        </div>
        <div class="field">
          <label for="tx-add-cat">Kategori</label>
          <select id="tx-add-cat">${CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select>
        </div>
        <div class="field">
          <label for="tx-amount">Jumlah (Rp)</label>
          <input id="tx-amount" class="amount" type="number" min="1000" step="1000" placeholder="100000" required>
        </div>
        <button type="submit">Tambah</button>
      </div>
    </form>
    <p class="small muted">Contoh: belanja pasar Rp 120.000 pada 30 November masuk ke kategori Makanan &amp; Belanja.</p>
  </section>`;
}

export function mountTransactions(root, state, rerender) {
  const search = root.querySelector('#tx-search');
  if (search) search.addEventListener('input', () => { state.txQuery = search.value; rerender(false); });
  const cat = root.querySelector('#tx-cat');
  if (cat) cat.addEventListener('change', () => { state.txCat = cat.value; rerender(); });
  const sort = root.querySelector('#tx-sort');
  if (sort) sort.addEventListener('change', () => {
    const [key, dir] = sort.value.split('-');
    state.txSort = key;
    state.txSortDir = dir;
    rerender();
  });
  const form = root.querySelector('#tx-add');
  if (form) form.addEventListener('submit', (event) => {
    event.preventDefault();
    const date = root.querySelector('#tx-date').value || '2026-11-30';
    const desc = root.querySelector('#tx-desc').value.trim();
    const catId = root.querySelector('#tx-add-cat').value;
    const amount = Math.round(Number(root.querySelector('#tx-amount').value) || 0);
    if (!desc || amount <= 0 || !catById(catId)) return;
    state.transactions.push({ date, desc, cat: catId, amount });
    state.txQuery = '';
    state.txCat = 'semua';
    rerender();
  });
}
