// Tagihan — 8 tagihan November lunas + 3 tagihan Desember yang bisa ditandai lunas.
import { BILLS_NOV, BILLS_DEC } from './data.js';
import { state, rupiah, fmtDate, billsNovPaid, billsDecTotal, billsDecPaidTotal } from './app.js';

export function renderBills() {
  const nov = BILLS_NOV.map((b) => `<tr>
    <td>${b.name}</td><td class="r num">${rupiah(b.amount)}</td>
    <td class="num">${fmtDate(b.due)}</td><td class="num">${fmtDate(b.paid)}</td>
    <td><span class="badge ok">Lunas</span></td><td></td></tr>`).join('');
  const dec = BILLS_DEC.map((b) => {
    const paid = state.decPaid.includes(b.id);
    return `<tr>
    <td>${b.name}</td><td class="r num">${rupiah(b.amount)}</td>
    <td class="num">${fmtDate(b.due)}</td><td class="num">${paid ? '29 Nov 2026' : '—'}</td>
    <td>${paid ? '<span class="badge ok">Lunas</span>' : '<span class="badge wait">Menunggu</span>'}</td>
    <td>${paid ? '' : `<button class="smallbtn" data-action="pay-dec" data-id="${b.id}">Tandai lunas</button>`}</td></tr>`;
  }).join('');
  const decPaid = billsDecPaidTotal();
  return `
  <h1>Tagihan</h1>
  <p class="muted">Semua tagihan November lunas — 4 dibayar sebelum jatuh tempo, 4 tepat pada jatuh tempo. Tiap tagihan di sini sama dengan satu baris di <a href="#/transaksi">Buku Kas</a> dengan jumlah yang sama — tidak dihitung ganda.</p>
  <div class="grid g3">
    <div class="card"><div class="label">Terbayar November</div><div class="big num">${rupiah(billsNovPaid())}</div><div class="muted">8 dari 8 tagihan lunas</div></div>
    <div class="card"><div class="label">Desember mendatang</div><div class="big num">${rupiah(billsDecTotal())}</div><div class="muted">3 tagihan pertama Desember</div></div>
    <div class="card"><div class="label">Sudah dibayar untuk Desember</div><div class="big num">${rupiah(decPaid)}</div><div class="muted">${state.decPaid.length} dari 3 tagihan · sisa ${rupiah(billsDecTotal() - decPaid)}</div></div>
  </div>
  <div class="card" style="margin-top:14px"><h2>November 2026 — semua lunas</h2>
    <div style="overflow-x:auto"><table>
    <thead><tr><th>Tagihan</th><th class="r">Jumlah</th><th>Jatuh tempo</th><th>Dibayar</th><th>Status</th><th></th></tr></thead>
    <tbody>${nov}
    <tr class="total"><td>Total terbayar</td><td class="r num">${rupiah(billsNovPaid())}</td><td colspan="4"></td></tr>
    </tbody></table></div></div>
  <div class="card" style="margin-top:14px"><h2>Desember 2026 — segera datang</h2>
    <p class="muted">Tekan “Tandai lunas” saat sudah membayar — status dan total di atas langsung berubah, dan tersimpan di perambanmu.</p>
    <div style="overflow-x:auto"><table>
    <thead><tr><th>Tagihan</th><th class="r">Jumlah</th><th>Jatuh tempo</th><th>Dibayar</th><th>Status</th><th></th></tr></thead>
    <tbody>${dec}
    <tr class="total"><td>Total Desember</td><td class="r num">${rupiah(billsDecTotal())}</td><td colspan="4"></td></tr>
    </tbody></table></div></div>
  <div class="card gold" style="margin-top:14px"><h2>Tips anti-denda ala Mahendra</h2>
    <p>Separuh tagihan dibayar 1–2 hari sebelum jatuh tempo (SPP dibayar 6 Nov untuk jatuh tempo 7 Nov; listrik 18 Nov untuk 20 Nov), separuhnya lagi tepat pada jatuh tempo (sewa 1 Nov, cicilan 5 Nov, BPJS 10 Nov, streaming 28 Nov). Caranya: begitu gajian masuk, Andi langsung memindahkan uang tagihan ke rekening terpisah — jadi uangnya tidak ikut terbelanja.</p></div>`;
}
