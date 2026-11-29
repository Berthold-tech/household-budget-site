// Kalkulator — 4 kalkulator yang menghitung dari input pengguna.
// Semua contoh awal memakai angka Keluarga Mahendra (bukan angka karangan).
import { rupiah, pct1 } from './app.js';

function num(id, fallback) {
  const v = Number(document.getElementById(id)?.value);
  return Number.isFinite(v) && v > 0 ? v : fallback;
}

function calc503020() {
  const income = num('c-income', 18000000);
  const el = document.getElementById('out-503020');
  if (!el) return;
  el.innerHTML = `<div class="kv"><span>Kebutuhan (50%)</span><strong class="num">${rupiah(income * 0.5)}</strong></div>
  <div class="kv"><span>Keinginan (30%)</span><strong class="num">${rupiah(income * 0.3)}</strong></div>
  <div class="kv"><span>Tabungan &amp; utang (20%)</span><strong class="num">${rupiah(income * 0.2)}</strong></div>
  <p class="muted">Keluarga Mahendra (penghasilan ${rupiah(18000000)}): kebutuhan ${rupiah(8740000)} (${pct1(8740000 / 18000000)} — di bawah 50%), keinginan ${rupiah(5105000)} (${pct1(5105000 / 18000000)}), tabungan ${rupiah(3600000)} (20,0%).</p>`;
}

function calcEmergency() {
  const need = num('c-need', 9000000);
  const months = num('c-emonths', 3);
  const saved = num('c-esaved', 9750000);
  const monthly = num('c-emonthly', 1500000);
  const target = need * months;
  const rest = Math.max(0, target - saved);
  const eta = monthly > 0 ? Math.ceil(rest / monthly) : 0;
  const el = document.getElementById('out-emergency');
  if (!el) return;
  el.innerHTML = `<div class="kv"><span>Target dana darurat (${months} bulan)</span><strong class="num">${rupiah(target)}</strong></div>
  <div class="kv"><span>Sudah terkumpul</span><strong class="num">${rupiah(saved)}</strong></div>
  <div class="kv"><span>Sisa yang harus dikumpulkan</span><strong class="num">${rupiah(rest)}</strong></div>
  <div class="kv"><span>Perkiraan selesai (${rupiah(monthly)}/bulan)</span><strong>${rest === 0 ? 'Sudah tercapai' : 'sekitar ' + eta + ' bulan lagi'}</strong></div>
  <p class="muted">Tahap 1 keluarga Mahendra: ${rupiah(18000000)} (2 bulan × ${rupiah(9000000)}), sudah ${rupiah(9750000)} (54%). Target penuh 3–6 bulan = ${rupiah(27000000)}–${rupiah(54000000)}.</p>`;
}

function calcDebt() {
  const debt = num('c-debt', 5400000);
  const pay = num('c-dpay', 900000);
  const extra = Number(document.getElementById('c-dextra')?.value || 0);
  const monthly = pay + Math.max(0, extra);
  const months = Math.ceil(debt / monthly);
  const normal = Math.ceil(debt / pay);
  const el = document.getElementById('out-debt');
  if (!el) return;
  el.innerHTML = `<div class="kv"><span>Sisa utang</span><strong class="num">${rupiah(debt)}</strong></div>
  <div class="kv"><span>Cicilan per bulan (pokok + tambahan)</span><strong class="num">${rupiah(monthly)}</strong></div>
  <div class="kv"><span>Lunas dalam</span><strong>${months} bulan (normalnya ${normal} bulan — hemat ${normal - months} bulan)</strong></div>
  <p class="muted">Contoh Mahendra: sisa cicilan motor ${rupiah(5400000)}, cicilan ${rupiah(900000)}/bulan → lunas Mei 2027. Tambah ${rupiah(300000)}/bulan → lunas dalam 5 bulan.</p>`;
}

function calcDaily() {
  const rest = num('c-drest', 555000);
  const days = num('c-ddays', 1);
  const el = document.getElementById('out-daily');
  if (!el) return;
  el.innerHTML = `<div class="kv"><span>Aman dibelanjakan per hari</span><strong class="big num">${rupiah(rest / days)}</strong></div>
  <p class="muted">Sisa anggaran ${rupiah(rest)} dibagi ${days} hari tersisa di bulan ini. Keluarga Mahendra per 29 Nov: sisa ${rupiah(555000)} untuk 1 hari (30 Nov) = ${rupiah(555000)}/hari.</p>`;
}

export function renderTools() {
  return `
  <h1>Kalkulator</h1>
  <p class="muted">Semua kalkulator menghitung langsung dari angka yang kamu ketik. Contoh awal memakai angka Keluarga Mahendra, November 2026.</p>
  <div class="grid g2">
    <div class="card"><h2>1 · Aturan 50 / 30 / 20</h2>
      <label for="c-income">Penghasilan sebulan (Rp)</label>
      <input id="c-income" type="number" value="18000000" min="100000" step="100000">
      <div class="result" id="out-503020"></div>
    </div>
    <div class="card"><h2>2 · Dana darurat</h2>
      <label for="c-need">Kebutuhan pokok sebulan (Rp)</label>
      <input id="c-need" type="number" value="9000000" min="100000" step="100000">
      <label for="c-emonths">Target (bulan kebutuhan pokok)</label>
      <select id="c-emonths"><option value="3">3 bulan</option><option value="4">4 bulan</option><option value="5">5 bulan</option><option value="6">6 bulan</option></select>
      <label for="c-esaved">Sudah terkumpul (Rp)</label>
      <input id="c-esaved" type="number" value="9750000" min="0" step="50000">
      <label for="c-emonthly">Setoran per bulan (Rp)</label>
      <input id="c-emonthly" type="number" value="1500000" min="0" step="50000">
      <div class="result" id="out-emergency"></div>
    </div>
    <div class="card"><h2>3 · Pelunasan cicilan</h2>
      <label for="c-debt">Sisa utang (Rp)</label>
      <input id="c-debt" type="number" value="5400000" min="100000" step="100000">
      <label for="c-dpay">Cicilan per bulan (Rp)</label>
      <input id="c-dpay" type="number" value="900000" min="10000" step="50000">
      <label for="c-dextra">Tambahan per bulan (Rp, boleh 0)</label>
      <input id="c-dextra" type="number" value="0" min="0" step="50000">
      <div class="result" id="out-debt"></div>
    </div>
    <div class="card"><h2>4 · Aman dibelanjakan hari ini</h2>
      <label for="c-drest">Sisa anggaran bulan ini (Rp)</label>
      <input id="c-drest" type="number" value="555000" min="0" step="10000">
      <label for="c-ddays">Hari tersisa di bulan ini</label>
      <input id="c-ddays" type="number" value="1" min="1" max="31" step="1">
      <div class="result" id="out-daily"></div>
      <p class="muted">Aturan mainnya: jangan belanja melebihi angka ini per hari, dan sisa bulan ini aman.</p>
    </div>
  </div>`;
}

export function wireTools() {
  const run = () => { calc503020(); calcEmergency(); calcDebt(); calcDaily(); };
  document.querySelectorAll('#view input, #view select').forEach((el) => el.addEventListener('input', run));
  run();
}
