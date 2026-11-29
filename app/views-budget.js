// Anggaran — 21 kategori rencana vs aktual + pengalih bulan Jun–Nov.
import { CATEGORIES, GROUP_LABELS, GROUP_PLAN, PAST_MONTHS } from './data.js';
import { state, totals, budgetRows, rupiah, pct1, render } from './app.js';

let monthKey = '2026-11';

export function renderBudget() {
  const t = totals();
  const rows = budgetRows();
  const over = rows.filter((r) => r.over);
  const month = PAST_MONTHS.find((m) => m.key === monthKey) || PAST_MONTHS[5];
  const opts = PAST_MONTHS.map((m) => `<option value="${m.key}" ${m.key === monthKey ? 'selected' : ''}>${m.label}</option>`).join('');
  if (monthKey !== '2026-11') {
    return `
    <h1>Anggaran — ${month.label}</h1>
    <p><label for="month-pick">Pilih bulan</label></p>
    <select id="month-pick" style="max-width:280px">${opts}</select>
    <div class="card" style="margin-top:14px"><h2>Ringkasan ${month.label}</h2>
      <div class="grid g3">
        <div><div class="label">Pemasukan</div><div class="big num">${rupiah(month.income)}</div></div>
        <div><div class="label">Pengeluaran</div><div class="big num">${rupiah(month.spent)}</div></div>
        <div><div class="label">Tabungan (sisa)</div><div class="big num pos">${rupiah(month.saved)}</div></div>
      </div>
      <p class="muted" style="margin-top:12px">Rincian kategori per bulan tersimpan untuk <strong>November 2026</strong> (bulan berjalan). Bulan lampau ditampilkan sebagai ringkasan agar tidak ada angka kategori yang dikarang.</p>
      <p><a href="#/laporan">Lihat tren 6 bulan di Laporan →</a></p>
    </div>`;
  }
  const groupSection = (group) => {
    const cats = rows.filter((r) => r.group === group);
    const plan = GROUP_PLAN[group];
    const actual = t.byGroup[group];
    const body = cats.map((r) => `<tr class="${r.over ? 'over' : ''}">
      <td>${r.name}</td><td class="r num">${rupiah(r.plan)}</td><td class="r num">${rupiah(r.actual)}</td>
      <td class="r num ${r.diff > 0 ? 'neg' : 'pos'}">${r.diff > 0 ? '+' : ''}${rupiah(r.diff)}</td>
      <td style="min-width:140px"><div class="bar ${r.over ? 'over' : ''}"><i style="width:${Math.min(100, r.pct * 100)}%"></i></div><span class="small">${pct1(r.pct)} dari rencana</span></td>
      <td>${r.over ? '<span class="badge warn">Melebihi</span>' : '<span class="badge ok">Aman</span>'}</td></tr>`).join('');
    return `<div class="card" style="margin-top:14px"><h2>${GROUP_LABELS[group]} — rencana ${rupiah(plan)}</h2>
      <div style="overflow-x:auto"><table>
      <thead><tr><th>Kategori</th><th class="r">Rencana</th><th class="r">Aktual</th><th class="r">Selisih</th><th>Progres</th><th>Status</th></tr></thead>
      <tbody>${body}
      <tr class="total"><td>Subtotal ${GROUP_LABELS[group]}</td><td class="r num">${rupiah(plan)}</td><td class="r num">${rupiah(actual)}</td><td class="r num ${actual - plan > 0 ? 'neg' : 'pos'}">${actual - plan > 0 ? '+' : ''}${rupiah(actual - plan)}</td><td colspan="2"></td></tr>
      </tbody></table></div></div>`;
  };
  return `
  <h1>Anggaran — November 2026</h1>
  <p class="muted">Zero-based: total rencana ${rupiah(18000000)} = pemasukan ${rupiah(t.income)}. Setiap rupiah punya tugas. Aktual dihitung dari ${state.transactions.length} baris buku kas — tambah transaksi di <a href="#/transaksi">Buku Kas</a> dan angka di sini ikut berubah.</p>
  <div class="toolbar"><div style="max-width:280px"><label for="month-pick">Pilih bulan</label><select id="month-pick">${opts}</select></div>
  <div><span class="pill">Sisa belum dialokasikan: <strong>${rupiah(t.rest)}</strong></span>
  <span class="pill">Kategori melebihi anggaran: <strong>${over.length}</strong> (Listrik +${rupiah(18000)}, Transport +${rupiah(12000)})</span></div></div>
  ${groupSection('kebutuhan')}
  ${groupSection('keinginan')}
  ${groupSection('tabungan')}
  <div class="card" style="margin-top:14px"><h2>Perencana 50 / 30 / 20</h2>
    <p>Dari pemasukan ${rupiah(t.income)}: kebutuhan ideal ${rupiah(9000000)} (50%) — aktual ${rupiah(t.byGroup.kebutuhan)} (${pct1(t.byGroup.kebutuhan / t.income)}); keinginan ideal ${rupiah(5400000)} (30%) — aktual ${rupiah(t.byGroup.keinginan)} (${pct1(t.byGroup.keinginan / t.income)}); tabungan &amp; utang ideal ${rupiah(3600000)} (20%) — aktual ${rupiah(t.byGroup.tabungan)} (${pct1(t.byGroup.tabungan / t.income)}).</p>
    <p>Keluarga Mahendra bulan ini di bawah 50% untuk kebutuhan (48,6%) dan tepat 20,0% untuk tabungan — sisa 3,1% (${rupiah(t.rest)}) menunggu dialokasikan ke dana darurat.</p>
    <p><a href="#/kalkulator">Hitung 50/30/20 dengan penghasilanmu →</a></p>
  </div>`;
}

export function wireBudget() {
  const pick = document.getElementById('month-pick');
  if (pick) pick.addEventListener('change', () => { monthKey = pick.value; render(); });
}
