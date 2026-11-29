// Halaman Tujuan Tabungan: progres tiap target dan tambah dana.
import { fmtIDR, esc } from '../format.js';

const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

function finishLabel(goal) {
  const left = goal.target - goal.saved;
  if (left <= 0) return 'Tercapai — target sudah terpenuhi.';
  const months = Math.ceil(left / goal.monthly);
  // Hitung dari November 2026 (bulan berjalan) ke depan.
  const total = 2026 * 12 + 10 + months; // 10 = November (indeks 0)
  const year = Math.floor(total / 12);
  const month = BULAN[total % 12];
  return `Sisa ${fmtIDR(left)} · sekitar ${months} bulan lagi (${month} ${year}) dengan iuran ${fmtIDR(goal.monthly)}/bulan.`;
}

export function renderGoals(state) {
  const totalTarget = state.goals.reduce((a, g) => a + g.target, 0);
  const totalSaved = state.goals.reduce((a, g) => a + g.saved, 0);
  const totalMonthly = state.goals.reduce((a, g) => a + g.monthly, 0);

  const cards = state.goals.map((g) => {
    const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
    const done = g.saved >= g.target;
    return `<div class="goal">
      <h3>${esc(g.name)}</h3>
      <p class="target">${esc(g.note)}</p>
      <div class="progress-track"><div class="progress-fill${done ? ' done' : ''}" style="width:${pct}%"></div></div>
      <div class="goal-nums"><span><b>${fmtIDR(g.saved)}</b> dari ${fmtIDR(g.target)}</span><span><b>${pct}%</b></span></div>
      <p class="small muted" style="margin:8px 0 0">${finishLabel(g)}</p>
      <div class="goal-actions">
        <div class="field"><label for="add-${g.id}">Tambah dana (Rp)</label>
        <input id="add-${g.id}" type="number" min="0" step="50000" value="100000" data-goal-add="${g.id}"></div>
        <button data-goal-fund="${g.id}">Tambah ke tabungan</button>
      </div>
    </div>`;
  }).join('');

  return `
  <div class="page-head">
    <h1>Tujuan Tabungan Keluarga</h1>
    <p>Empat target yang ditabung bersama setiap bulan. Tambah dana ke salah satu tujuan dan lihat
    progres serta perkiraan waktunya berubah seketika.</p>
  </div>

  <div class="stats">
    <div class="stat"><div class="label">Total target</div><div class="value">${fmtIDR(totalTarget)}</div><div class="note">Empat tujuan keluarga</div></div>
    <div class="stat good"><div class="label">Sudah terkumpul</div><div class="value">${fmtIDR(totalSaved)}</div><div class="note">${Math.round((totalSaved / totalTarget) * 100)}% dari semua target</div></div>
    <div class="stat"><div class="label">Iuran gabungan</div><div class="value">${fmtIDR(totalMonthly)}/bln</div><div class="note">Disetor tiap gajian tanggal 25</div></div>
    <div class="stat accent"><div class="label">Target terdekat</div><div class="value small">Laptop untuk Anak</div><div class="note">75% · sekitar 5 bulan lagi</div></div>
  </div>

  <section class="card">
    <h2>Semua tujuan</h2>
    <p class="sub">Perkiraan waktu dihitung dari sisa target dibagi iuran bulanan.</p>
    <div class="goal-grid">${cards}</div>
  </section>`;
}

export function mountGoals(root, state, rerender) {
  root.querySelectorAll('[data-goal-fund]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-goal-fund');
      const input = root.querySelector(`[data-goal-add="${id}"]`);
      const amount = Math.round(Number(input ? input.value : 0) || 0);
      const goal = state.goals.find((g) => g.id === id);
      if (goal && amount > 0) {
        goal.saved = Math.min(goal.target, goal.saved + amount);
        rerender();
      }
    });
  });
}
