// Buku Kas — 48 baris, filter, pencarian, tambah & hapus transaksi.
import { CATEGORIES, GROUP_LABELS } from './data.js';
import { state, totals, rupiah, fmtDate, catName, saveState, render } from './app.js';

let filterCat = 'semua';
let filterType = 'semua';
let filterText = '';

function filteredRows() {
  return [...state.transactions]
    .filter((t) => (filterCat === 'semua' || t.category === filterCat))
    .filter((t) => (filterType === 'semua' || t.type === filterType))
    .filter((t) => !filterText || t.desc.toLowerCase().includes(filterText.toLowerCase()))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function renderLedger() {
  const rows = filteredRows();
  const t = totals();
  const sumRows = rows.filter((r) => r.type !== 'masuk').reduce((s, r) => s + r.amount, 0);
  const sumIn = rows.filter((r) => r.type === 'masuk').reduce((s, r) => s + r.amount, 0);
  const options = CATEGORIES.map((c) => `<option value="${c.id}" ${filterCat === c.id ? 'selected' : ''}>${c.name}</option>`).join('');
  const body = rows.map((r) => `<tr>
      <td class="num">${fmtDate(r.date)}</td>
      <td>${r.desc}</td>
      <td>${r.category ? catName(r.category) : 'Pemasukan'}</td>
      <td class="r num ${r.type === 'masuk' ? 'pos' : ''}">${r.type === 'masuk' ? '+' : '−'} ${rupiah(r.amount)}</td>
      <td><button class="danger smallbtn" data-action="delete-tx" data-id="${r.id}">Hapus</button></td>
    </tr>`).join('');
  return `
  <h1>Buku Kas — November 2026</h1>
  <p class="muted">${state.transactions.length} baris tercatat (3 pemasukan · 40 belanja · 5 alokasi). Total pemasukan ${rupiah(t.income)}, total keluar ${rupiah(t.out)}, sisa ${rupiah(t.rest)}. Jumlah transaksi per kategori sama persis dengan kolom Aktual di <a href="#/anggaran">Anggaran</a>.</p>
  <div class="card"><h2>Tambah transaksi</h2>
    <form id="add-tx"><div class="grid g3">
      <div><label for="tx-date">Tanggal</label><input id="tx-date" type="date" value="2026-11-29" min="2026-11-01" max="2026-11-30" required></div>
      <div><label for="tx-amount">Jumlah (Rp)</label><input id="tx-amount" type="number" min="1000" step="1000" placeholder="mis. 150000" required></div>
      <div><label for="tx-desc">Deskripsi</label><input id="tx-desc" type="text" maxlength="80" placeholder="mis. Belanja sayur pasar" required></div>
      <div><label for="tx-cat">Kategori</label><select id="tx-cat">${CATEGORIES.map((c) => `<option value="${c.id}">${c.name} (${GROUP_LABELS[c.group]})</option>`).join('')}<option value="">Pemasukan (tanpa kategori)</option></select></div>
      <div><label for="tx-type">Jenis</label><select id="tx-type"><option value="keluar">Belanja</option><option value="masuk">Pemasukan</option><option value="alokasi">Alokasi / tabungan</option></select></div>
    </div>
    <p style="margin-top:12px"><button type="submit">Simpan transaksi</button>
    <button type="button" class="ghost" data-action="reset-data">Reset ke data awal (48 baris)</button></p>
    <p class="muted">Transaksi yang ditambah langsung menghitung ulang Dasbor, Anggaran, dan total di halaman ini — dan tersimpan di perambanmu (localStorage).</p>
    </form></div>
  <div class="card" style="margin-top:14px"><div class="toolbar">
    <div><label for="f-cat">Kategori</label><select id="f-cat"><option value="semua">Semua kategori</option>${options}</select></div>
    <div><label for="f-type">Jenis</label><select id="f-type">
      <option value="semua" ${filterType === 'semua' ? 'selected' : ''}>Semua jenis</option>
      <option value="masuk" ${filterType === 'masuk' ? 'selected' : ''}>Pemasukan</option>
      <option value="keluar" ${filterType === 'keluar' ? 'selected' : ''}>Belanja</option>
      <option value="alokasi" ${filterType === 'alokasi' ? 'selected' : ''}>Alokasi / tabungan</option>
    </select></div>
    <div><label for="f-text">Cari deskripsi</label><input id="f-text" type="search" placeholder="mis. pasar, SPP, bensin…" value="${filterText.replace(/"/g, '&quot;')}"></div>
  </div>
  <p class="small">Menampilkan <strong>${rows.length}</strong> baris · pemasukan terfilter ${rupiah(sumIn)} · keluar terfilter ${rupiah(sumRows)}</p>
  <div style="overflow-x:auto"><table>
    <thead><tr><th>Tanggal</th><th>Deskripsi</th><th>Kategori</th><th class="r">Jumlah</th><th></th></tr></thead>
    <tbody>${body || '<tr><td colspan="5">Tidak ada transaksi yang cocok dengan filter.</td></tr>'}</tbody>
  </table></div></div>`;
}

export function wireLedger() {
  const cat = document.getElementById('f-cat');
  const type = document.getElementById('f-type');
  const text = document.getElementById('f-text');
  const form = document.getElementById('add-tx');
  if (cat) cat.addEventListener('change', () => { filterCat = cat.value; render(); });
  if (type) type.addEventListener('change', () => { filterType = type.value; render(); });
  if (text) text.addEventListener('input', () => { filterText = text.value; render(); const again = document.getElementById('f-text'); if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); } });
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const amount = Number(document.getElementById('tx-amount').value);
    const desc = document.getElementById('tx-desc').value.trim();
    const date = document.getElementById('tx-date').value || '2026-11-29';
    const typeVal = document.getElementById('tx-type').value;
    const catVal = document.getElementById('tx-cat').value || null;
    if (!amount || amount <= 0 || !desc) return;
    state.transactions.push({ id: 'tx-user-' + Date.now(), date, desc, category: typeVal === 'masuk' ? null : catVal, amount, type: typeVal });
    saveState();
    render();
  });
}
