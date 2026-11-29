// Pembuat grafik SVG murni — tanpa pustaka, tanpa canvas, tanpa jaringan.
import { fmtJt } from './format.js';

// Donat pembagian pengeluaran per kategori. parts: [{label, value, color}].
export function donutSVG(parts, size) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  const r = 80;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const arcs = parts.map((p) => {
    const frac = p.value / total;
    const len = frac * c;
    const dash = `${Math.max(len - 2, 0)} ${c - Math.max(len - 2, 0)}`;
    const svg = `<circle cx="100" cy="100" r="${r}" fill="none" stroke="${p.color}" stroke-width="34" stroke-dasharray="${dash}" stroke-dashoffset="${-offset}" />`;
    offset += len;
    return svg;
  }).join('');
  const center = `<text x="100" y="94" text-anchor="middle" font-size="14" fill="#5d6b66">Total belanja</text>` +
    `<text x="100" y="118" text-anchor="middle" font-size="17" font-weight="800" fill="#1f2a26">${fmtJt(total)}</text>`;
  return `<svg viewBox="0 0 200 200" width="${size}" height="${size}" role="img" aria-label="Diagram donat pengeluaran per kategori">${arcs}${center}</svg>`;
}

// Grafik garis tren pengeluaran. points: [{label, spending}].
export function lineChartSVG(points, width, height) {
  const padL = 58;
  const padR = 12;
  const padT = 14;
  const padB = 26;
  const values = points.map((p) => p.spending);
  const min = Math.min(...values) * 0.985;
  const max = Math.max(...values) * 1.005;
  const x = (i) => padL + ((width - padL - padR) * i) / (points.length - 1);
  const y = (v) => padT + ((max - v) / (max - min)) * (height - padT - padB);
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.spending).toFixed(1)}`).join(' ');
  const area = `${line} L${x(points.length - 1).toFixed(1)},${height - padB} L${x(0).toFixed(1)},${height - padB} Z`;
  const dots = points.map((p, i) =>
    `<circle cx="${x(i).toFixed(1)}" cy="${y(p.spending).toFixed(1)}" r="4.5" fill="#0b5d4e" stroke="#fffdf7" stroke-width="2" />`).join('');
  const labels = points.map((p, i) =>
    `<text x="${x(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11.5" fill="#5d6b66">${p.label}</text>` +
    `<text x="${x(i).toFixed(1)}" y="${(y(p.spending) - 10).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1f2a26">Rp ${(p.spending / 1000000).toFixed(1).replace('.', ',')} jt</text>`).join('');
  const grid = [0.25, 0.5, 0.75].map((f) => {
    const gy = padT + (height - padT - padB) * f;
    return `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" stroke="#e3dcc9" stroke-width="1" />`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Tren pengeluaran enam bulan terakhir">${grid}<path d="${area}" fill="#0b5d4e" opacity="0.10" /><path d="${line}" fill="none" stroke="#0b5d4e" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />${dots}${labels}</svg>`;
}
