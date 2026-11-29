// Dasbor — ringkasan November 2026 Keluarga Mahendra.
import { CATEGORIES, GROUP_LABELS, GROUP_PLAN, BILLS_DEC, GOALS, FAMILY } from './data.js';
import { totals, budgetRows, rupiah, rupiahShort, pct1, billsDecTotal } from './app.js';
import { barChart, donutChart } from './charts.js';

export function renderDashboard() {
  const t = totals();
  const rows = budgetRows();
  const over = rows.filter((r) => r.over);
  const spentByCat = [...rows].sort((a, b) => b.actual - a.actual).slice(0, 8);
  const shortName = (n) => ({ 'Dana darurat': 'Darurat', 'Uang saku anak': 'Uang saku', 'Makan di luar & jajan': 'Makan luar', 'Belanja dapur': 'Dapur', 'Cicilan motor': 'Cicilan', 'Sekolah anak': 'Sekolah', 'Sewa rumah': 'Sewa' }[n] || n.split(' ')[0]);
  const bars = spentByCat.map((r) => ({
    label: shortName(r.name), short: rupiahShort(r.actual),
    value: r.actual, over: r.over,
  }));
  const donut = [
    { label: 'Kebutuhan', value: t.byGroup.kebutuhan, color: '#2e6b3e', pct: pct1(t.byGroup.kebutuhan / t.income) },
    { label: 'Keinginan', value: t.byGroup.keinginan, color: '#c98a1b', pct: pct1(t.byGroup.keinginan / t.income) },
    { label: 'Tabungan & utang', value: t.byGroup.tabungan, color: '#5b7fa6', pct: pct1(t.byGroup.tabungan / t.income) },
    { label: 'Sisa', value: t.rest, color: '#b7c4a8', pct: pct1(t.rest / t.income) },
  ];
  const goalCards = GOALS.map((g) => {
    const p = Math.round((g.saved / g.target) * 100);
    return `<div class="card"><div class="label">${g.name}</div>
      <div class="big num">${rupiahShort(g.saved)}</div>
      <div class="muted">dari ${rupiah(g.target)} · ${p}% · selesai ${g.finish}</div>
      <div class="bar goldbar"><i style="width:${p}%"></i></div>
      <div class="small">Sisa ${rupiah(g.target - g.saved)} · setor ${rupiah(g.monthly)}/bulan</div></div>`;
  }).join('');
  const bills = BILLS_DEC.map((b) => `<div class="kv"><span>${b.name} <span class="muted">· jatuh tempo ${b.due.slice(8)} Des</span></span><strong class="num">${rupiah(b.amount)}</strong></div>`).join('');
  const warn = over.length
    ? `<div class="card warn"><h3>⚠ Dua kategori melebihi anggaran</h3><p>${over.map((r) => `<strong>${r.name}</strong> +${rupiah(r.diff)} dari rencana ${rupiah(r.plan)}`).join(' · ')}. Bukan kegagalan — selisihnya tertutup sisa dari kategori lain, dan sisa bulan ini masih ${rupiah(t.rest)}.</p></div>`
    : '';
  return `
  <div class="card hero">
    <h1>Anggaran ${FAMILY.month} — ${FAMILY.name}</h1>
    <p class="muted">${FAMILY.members} · ${FAMILY.home} · Data per 29 Nov 2026 — setiap rupiah punya tugas (zero-based).</p>
    <div class="grid g4">
      <div><div class="label">Pemasukan</div><div class="big num">${rupiah(t.income)}</div><div class="muted">Gaji Andi 9,5 jt · Gaji Sari 6,2 jt · Warung 2,3 jt</div></div>
      <div><div class="label">Terbelanja &amp; dialokasikan</div><div class="big num">${rupiah(t.out)}</div><div class="muted">Dari 48 baris buku kas</div></div>
      <div><div class="label">Sisa belum dialokasikan</div><div class="big num pos">${rupiah(t.rest)}</div><div class="muted">Aman dibelanjakan: ${rupiah(t.rest)} untuk 1 hari tersisa (30 Nov)</div></div>
      <div><div class="label">Kekayaan bersih</div><div class="big num">${rupiah(20855000)}</div><div class="muted">Aset 26.255.000 − utang motor 5.400.000</div></div>
    </div>
  </div>
  <div class="grid g2" style="margin-top:14px">
    <div class="card"><h2>Aturan 50 / 30 / 20 — realisasi bulan ini</h2>
      ${donutChart(donut, { center: '48,6%', centerSub: 'kebutuhan' })}
      <div class="kv"><span>Kebutuhan — rencana ${rupiah(GROUP_PLAN.kebutuhan)} (50%)</span><strong class="num">${rupiah(t.byGroup.kebutuhan)} · ${pct1(t.byGroup.kebutuhan / t.income)}</strong></div>
      <div class="kv"><span>Keinginan — rencana ${rupiah(GROUP_PLAN.keinginan)} (30%)</span><strong class="num">${rupiah(t.byGroup.keinginan)} · ${pct1(t.byGroup.keinginan / t.income)}</strong></div>
      <div class="kv"><span>Tabungan &amp; utang — rencana ${rupiah(GROUP_PLAN.tabungan)} (20%)</span><strong class="num">${rupiah(t.byGroup.tabungan)} · ${pct1(t.byGroup.tabungan / t.income)}</strong></div>
      <div class="kv"><span>Sisa belum dialokasikan</span><strong class="num">${rupiah(t.rest)} · ${pct1(t.rest / t.income)}</strong></div>
      <p class="muted">Persentase dibulatkan ke 1 desimal; jumlahnya 100,1% karena pembulatan. <a href="#/kalkulator">Cek 50/30/20 dengan penghasilanmu →</a></p>
    </div>
    <div class="card"><h2>Pengeluaran terbesar bulan ini</h2>
      ${barChart(bars)}
      <p class="muted">Belanja dapur yang terbesar (${rupiah(2640000)}), disusul sewa rumah (${rupiah(2500000)}). Delapan kategori di atas = ${rupiah(spentByCat.reduce((s, r) => s + r.actual, 0))} dari total ${rupiah(t.out)}.</p>
      <p><a href="#/anggaran">Lihat semua 21 kategori di Anggaran →</a></p>
    </div>
  </div>
  <div style="margin-top:14px">${warn}</div>
  <div class="grid g3" style="margin-top:14px">${goalCards}</div>
  <div class="grid g2" style="margin-top:14px">
    <div class="card"><h2>Tagihan Desember — segera datang</h2>
      ${bills}
      <div class="kv"><strong>Total 3 tagihan pertama Desember</strong><strong class="num">${rupiah(billsDecTotal())}</strong></div>
      <p><a href="#/tagihan">Kelola semua tagihan →</a> · November: 8 tagihan lunas, total ${rupiah(5427000)}.</p>
    </div>
    <div class="card"><h2>Mulai dari sini</h2>
      <p><strong>Baru mencatat?</strong> Buka <a href="#/transaksi">Buku Kas</a> dan tambah transaksi pertamamu — semua total di situs ini langsung ikut berubah.</p>
      <p><strong>Anggaran bocor?</strong> Baca <a href="#/panduan">Panduan zero-based 15 menit</a> — cara keluarga Mahendra menutup bulan dengan sisa ${rupiah(t.rest)}.</p>
      <p><strong>Berapa dana darurat yang cukup?</strong> Hitung di <a href="#/kalkulator">Kalkulator dana darurat</a> — tahap 1 keluarga ini ${rupiah(18000000)} (2 bulan kebutuhan pokok).</p>
      <p><a href="#/laporan">Laporan 6 bulan →</a> September paling hemat (tabungan ${rupiah(1150000)}), Agustus paling boros (pengeluaran ${rupiah(17640000)}).</p>
    </div>
  </div>`;
}
