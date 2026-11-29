// Laporan — tren 6 bulan Jun–Nov 2026.
import { TREND, CATEGORIES } from './data.js';
import { totals, budgetRows, rupiah } from './app.js';
import { lineChart } from './charts.js';

export function renderReport() {
  const totalIncome = TREND.reduce((s, m) => s + m.income, 0);
  const totalSpent = TREND.reduce((s, m) => s + m.spent, 0);
  const totalSaved = TREND.reduce((s, m) => s + m.saved, 0);
  const n = TREND.length;
  const avgIncome = Math.round(totalIncome / n);
  const avgSpent = Math.round(totalSpent / n);
  const avgSaved = Math.round(totalSaved / n);
  const best = [...TREND].sort((a, b) => b.saved - a.saved)[0];
  const worst = [...TREND].sort((a, b) => b.spent - a.spent)[0];
  const least = [...TREND].sort((a, b) => a.saved - b.saved)[0];
  const topIncome = [...TREND].sort((a, b) => b.income - a.income)[0];
  const labels = TREND.map((m) => m.month.split(' ')[0]);
  const chart = lineChart([
    { label: 'Pemasukan', color: '#2e6b3e', values: TREND.map((m) => m.income), labels },
    { label: 'Pengeluaran', color: '#b3372a', values: TREND.map((m) => m.spent), labels },
    { label: 'Tabungan', color: '#c98a1b', values: TREND.map((m) => m.saved), labels },
  ]);
  const rows = TREND.map((m) => `<tr>
    <td>${m.month}</td><td class="r num">${rupiah(m.income)}</td><td class="r num">${rupiah(m.spent)}</td>
    <td class="r num pos">${rupiah(m.saved)}</td><td class="r num">${((m.saved / m.income) * 100).toLocaleString('id-ID', { maximumFractionDigits: 1 })}%</td></tr>`).join('');
  const cats = budgetRows().sort((a, b) => b.actual - a.actual).slice(0, 6)
    .map((c) => `<div class="kv"><span>${c.name}</span><strong class="num">${rupiah(c.actual)} / rencana ${rupiah(c.plan)}</strong></div>`).join('');
  const food = budgetRows().filter((c) => c.id === 'dapur' || c.id === 'makan-luar').reduce((s, c) => s + c.actual, 0);
  return `
  <h1>Laporan — 6 Bulan Terakhir</h1>
  <p class="muted">Juni–November 2026. Pemasukan relatif stabil (${rupiah(17400000)}–${rupiah(18200000)}); yang bergerak adalah pengeluaran — dan di situlah tabungan ditentukan.</p>
  <div class="grid g4">
    <div class="card"><div class="label">Rata-rata pemasukan / bln</div><div class="big num">${rupiah(avgIncome)}</div></div>
    <div class="card"><div class="label">Rata-rata pengeluaran / bln</div><div class="big num">${rupiah(avgSpent)}</div></div>
    <div class="card"><div class="label">Rata-rata tabungan / bln</div><div class="big num pos">${rupiah(avgSaved)}</div></div>
    <div class="card"><div class="label">Total tabungan 6 bln</div><div class="big num pos">${rupiah(totalSaved)}</div></div>
  </div>
  <div class="card" style="margin-top:14px"><h2>Tren pemasukan vs pengeluaran vs tabungan</h2>
    ${chart}
    <p class="muted">Tabungan digambar pada skala yang sama — kecil, tapi selalu positif. Enam bulan berturut-turut tanpa satu pun bulan defisit.</p>
  </div>
  <div class="grid g2" style="margin-top:14px">
    <div class="card"><h2>Bulan paling hemat &amp; paling boros</h2>
      <div class="kv"><span>🌿 Paling hemat — ${best.month}</span><strong class="num pos">tabungan ${rupiah(best.saved)}</strong></div>
      <div class="kv"><span>🔥 Paling boros — ${worst.month}</span><strong class="num neg">pengeluaran ${rupiah(worst.spent)}</strong></div>
      <p>${worst.month} pengeluaran tertinggi (${rupiah(worst.spent)}) sekaligus tabungan terendah (${rupiah(least.saved)}); ${topIncome.month} pemasukan tertinggi (${rupiah(topIncome.income)}) sekaligus tabungan tertinggi (${rupiah(best.saved)}). Rincian kategori bulan lampau tidak dicatat — hanya ringkasan bulanannya.</p>
      <p class="muted">Pelajaran 6 bulan: satu bulan boros tidak merusak tahun — asal bulan berikutnya kembali ke rencana. Total tabungan 6 bulan ${rupiah(totalSaved)} = sekitar seperempat pemasukan sebulan (${((totalSaved / TREND[n - 1].income) * 100).toLocaleString('id-ID', { maximumFractionDigits: 1 })}%).</p>
    </div>
    <div class="card"><h2>Kategori terbesar — November 2026</h2>
      ${cats}
      <p class="muted">Enam kategori terbesar November = ${rupiah(budgetRows().sort((a, b) => b.actual - a.actual).slice(0, 6).reduce((s, c) => s + c.actual, 0))} dari total ${rupiah(totals().out)}. Belanja dapur dan makan di luar saja sudah ${rupiah(food)} — seperlima dari total keluar bulan ini.</p>
    </div>
  </div>
  <div class="card" style="margin-top:14px"><h2>Tabel 6 bulan</h2>
    <div style="overflow-x:auto"><table>
    <thead><tr><th>Bulan</th><th class="r">Pemasukan</th><th class="r">Pengeluaran</th><th class="r">Tabungan</th><th class="r">Tingkat tabung</th></tr></thead>
    <tbody>${rows}
    <tr class="total"><td>Rata-rata</td><td class="r num">${rupiah(avgIncome)}</td><td class="r num">${rupiah(avgSpent)}</td><td class="r num">${rupiah(avgSaved)}</td><td class="r num">${((avgSaved / avgIncome) * 100).toLocaleString('id-ID', { maximumFractionDigits: 1 })}%</td></tr>
    </tbody></table></div></div>`;
}
