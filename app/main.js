// DompetKeluarga — perute hash dan pengelola status sesi.
// Satu-satunya berkas yang dimuat index.html; tiap halaman dirender dari
// modul tampilannya sendiri, dan semua perubahan pengguna tersimpan di memori.
import { CATEGORIES, TRANSACTIONS, BILLS, GOALS } from './data.js';
import { renderOverview } from './views/overview.js';
import { renderPlanner, mountPlanner } from './views/planner.js';
import { renderTransactions, mountTransactions } from './views/transactions.js';
import { renderBills, mountBills } from './views/bills.js';
import { renderGoals, mountGoals } from './views/goals.js';

// Status sesi: anggaran yang bisa diubah, transaksi yang bisa ditambah,
// status tagihan, dan dana tiap tujuan. Berawal dari data contoh.
const state = {
  budgets: CATEGORIES.map((c) => ({ id: c.id, budget: c.budget })),
  transactions: TRANSACTIONS.map((t) => ({ ...t })),
  bills: BILLS.map((b) => ({ ...b })),
  goals: GOALS.map((g) => ({ ...g })),
  plannerMonth: 'nov',
  txQuery: '',
  txCat: 'semua',
  txSort: 'date',
  txSortDir: 'desc',
};

const ROUTES = {
  overview: { render: renderOverview, mount: null, label: 'Ringkasan' },
  planner: { render: renderPlanner, mount: mountPlanner, label: 'Perencana' },
  transactions: { render: renderTransactions, mount: mountTransactions, label: 'Transaksi' },
  bills: { render: renderBills, mount: mountBills, label: 'Tagihan' },
  goals: { render: renderGoals, mount: mountGoals, label: 'Tujuan Tabungan' },
};

function routeFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '').split('/')[0];
  if (raw === 'perencana') return 'planner';
  if (raw === 'transaksi') return 'transactions';
  if (raw === 'tagihan') return 'bills';
  if (raw === 'tujuan') return 'goals';
  return 'overview';
}

const view = document.getElementById('view');

function rerender(keepFocus = true) {
  const name = routeFromHash();
  const route = ROUTES[name];
  const active = document.activeElement;
  const focusId = keepFocus && active && active.id ? active.id : null;
  view.innerHTML = route.render(state);
  if (route.mount) route.mount(view, state, () => rerender(true));
  document.querySelectorAll('.site-nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('data-route') === name);
  });
  if (focusId) {
    const next = document.getElementById(focusId);
    if (next) next.focus();
  }
  document.title = 'DompetKeluarga — ' + route.label;
}

window.addEventListener('hashchange', () => rerender(true));
rerender(true);
