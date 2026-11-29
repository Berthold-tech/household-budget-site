// Tabungan & Tujuan — 3 goals, rekening, dan kekayaan bersih.
import { GOALS, ACCOUNTS, DEBT } from './data.js';
import { rupiah, netWorth } from './app.js';

export function renderGoals() {
  const totalSaved = GOALS.reduce((s, g) => s + g.saved, 0);
  const totalTarget = GOALS.reduce((s, g) => s + g.target, 0);
  const goals = GOALS.map((g) => {
    const p = Math.round((g.saved / g.target) * 100);
    const rest = g.target - g.saved;
    const months = Math.ceil(rest / g.monthly);
    return `<div class="card"><h2>${g.name}</h2>
      <p class="muted">${g.note}</p>
      <div class="big num">${rupiah(g.saved)}</div>
      <div class="muted">dari target ${rupiah(g.target)} · ${p}%</div>
      <div class="bar goldbar"><i style="width:${p}%"></i></div>
      <div class="kv"><span>Sisa</span><strong class="num">${rupiah(rest)}</strong></div>
      <div class="kv"><span>Setoran rutin</span><strong class="num">${rupiah(g.monthly)} / bulan</strong></div>
      <div class="kv"><span>Perkiraan selesai</span><strong>${g.finish} (sekitar ${months} bulan lagi)</strong></div>
    </div>`;
  }).join('');
  const accounts = ACCOUNTS.map((a) => `<div class="kv"><span>${a.name}</span><strong class="num">${rupiah(a.balance)}</strong></div>`).join('');
  const assets = ACCOUNTS.reduce((s, a) => s + a.balance, 0);
  return `
  <h1>Tabungan &amp; Tujuan</h1>
  <p class="muted">Total terkumpul di 3 tujuan: <strong>${rupiah(totalSaved)}</strong> dari target ${rupiah(totalTarget)} (${Math.round((totalSaved / totalTarget) * 100)}%). Saldo tiap tujuan sama dengan saldo rekening tujuannya — satu angka, dua tempat tampil.</p>
  <div class="grid g3">${goals}</div>
  <div class="grid g2" style="margin-top:14px">
    <div class="card"><h2>Rekening keluarga — per 29 Nov 2026</h2>
      ${accounts}
      <div class="kv"><strong>Total aset</strong><strong class="num">${rupiah(assets)}</strong></div>
      <p class="muted">Rekening dana darurat ${rupiah(9750000)} = saldo tujuan dana darurat. Tabungan pendidikan ${rupiah(7200000)} = saldo tujuan SMP Dimas. Tabungan liburan ${rupiah(3200000)} = saldo tujuan Yogyakarta.</p>
    </div>
    <div class="card"><h2>Kekayaan bersih</h2>
      <div class="kv"><span>Total aset</span><strong class="num">${rupiah(assets)}</strong></div>
      <div class="kv"><span>${DEBT.name}</span><strong class="num neg">− ${rupiah(DEBT.balance)}</strong></div>
      <div class="kv"><strong>Kekayaan bersih</strong><strong class="big num">${rupiah(netWorth())}</strong></div>
      <p class="muted">Cicilan motor ${rupiah(900000)}/bulan, sisa 6 kali, lunas Mei 2027 (Des, Jan, Feb, Mar, Apr, Mei). Reksa dana ${rupiah(2400000)} = 6 bulan × ${rupiah(400000)}.</p>
      <p><a href="#/kalkulator">Hitung pelunasan cicilan lebih cepat →</a></p>
    </div>
  </div>
  <div class="card gold" style="margin-top:14px"><h2>Dana darurat: tahap 1 dulu, target penuh kemudian</h2>
    <p>Tahap 1 keluarga Mahendra adalah ${rupiah(18000000)} — 2 bulan kebutuhan pokok (2 × ${rupiah(9000000)}), sudah 54% (${rupiah(9750000)}). Target penuh menurut pakar adalah 3–6 bulan kebutuhan pokok (${rupiah(27000000)}–${rupiah(54000000)}) — itu target jangka panjang, bukan yang dikejar bulan ini. <a href="#/kalkulator">Hitung target dana daruratmu →</a></p></div>`;
}
