// Panduan — 3 panduan orisinal + FAQ.
export function renderGuides() {
  return `
  <h1>Panduan — Cara Keluarga Mahendra Mengatur Uang</h1>
  <p class="muted">Ditulis dari praktik keluarga ini sendiri, November 2026. Bukan teori impor — semua contoh memakai angka yang tampil di situs ini.</p>
  <div class="card"><h2>1 · Anggaran zero-based dalam 15 menit</h2>
    <p>Zero-based artinya: <strong>setiap rupiah pemasukan punya tugas sebelum bulan dimulai</strong>. Pemasukan keluarga ini ${'Rp 18.000.000'} — dan rencana bulanannya juga tepat ${'Rp 18.000.000'} (kebutuhan 9 jt, keinginan 5,4 jt, tabungan &amp; utang 3,6 jt). Sisa nol di atas kertas; sisa yang muncul di akhir bulan (bulan ini ${'Rp 555.000'}) adalah bonus, bukan kebocoran.</p>
    <ol>
      <li><strong>Tulis pemasukan pasti dulu</strong> — gaji Andi 9,5 jt, gaji Sari 6,2 jt, warung 2,3 jt. Jangan masukkan penghasilan yang belum pasti.</li>
      <li><strong>Bagi ke tiga kantong 50/30/20</strong> — kebutuhan, keinginan, tabungan &amp; utang. Kantong kebutuhan diisi paling dulu.</li>
      <li><strong>Turunkan ke 21 kategori</strong> seperti di halaman <a href="#/anggaran">Anggaran</a> — sewa, dapur, listrik, sampai uang saku anak.</li>
      <li><strong>Cek tiap Minggu</strong> (5 menit, di <a href="#/transaksi">Buku Kas</a>): kategori mana yang sudah 80% padahal bulan baru setengah jalan.</li>
      <li><strong>Tutup bulan dengan rekonsiliasi</strong>: aktual 17.445.000 + sisa 555.000 harus sama dengan pemasukan 18.000.000. Kalau tidak sama, ada transaksi yang belum dicatat.</li>
    </ol>
  </div>
  <div class="card" style="margin-top:14px"><h2>2 · Amplop digital: satu rekening, banyak kantong</h2>
    <p>Keluarga ini tidak punya 21 rekening. Mereka punya satu rekening utama dan <strong>aturan pindah uang di awal bulan</strong>: begitu gajian masuk, uang sewa (2,5 jt), cicilan (900 rb), dan SPP (750 rb) langsung dipindah ke rekening terpisah. Sisanya yang boleh dipakai harian. Hasilnya: 8 dari 8 tagihan November lunas tepat waktu — tanpa satu pun denda.</p>
    <p>Amplop digital versi rumahan: tiga kantong saja sudah cukup — <strong>tagihan tetap</strong> (sewa + cicilan + SPP + listrik + air + internet ≈ 5,1 jt), <strong>belanja harian</strong> (dapur + transport + makan di luar ≈ 4,4 jt), dan <strong>tabungan</strong> (3,6 jt yang langsung disetor tanggal 2–10 tiap bulan, sebelum sempat terbelanja).</p>
  </div>
  <div class="card" style="margin-top:14px"><h2>3 · Dana darurat keluarga: tahap 1 dulu</h2>
    <p>Target penuh dana darurat (3–6 bulan kebutuhan pokok) keluarga ini adalah ${'Rp 27.000.000'}–${'Rp 54.000.000'} — angka yang membuat orang menyerah sebelum mulai. Keluarga Mahendra memecahnya: <strong>tahap 1 = 2 bulan kebutuhan pokok = ${'Rp 18.000.000'}</strong>, sudah 54% (${'Rp 9.750.000'}) dengan setoran ${'Rp 1.500.000'}/bulan, selesai Mei 2027. Tahap 1 menutup risiko paling umum (motor rusak, anak sakit, warung sepi sebulan). Setelah tahap 1 selesai, setoran yang sama dialihkan ke uang pangkal SMP Dimas.</p>
    <p><a href="#/kalkulator">Hitung target dana daruratmu di Kalkulator →</a></p>
  </div>
  <h2 style="margin-top:20px">Pertanyaan yang sering ditanya</h2>
  <details><summary>Kenapa anggaran kami selalu bocor di belanja dapur?</summary>
  <p>Karena belanja dapur adalah kategori yang paling sering disentuh — keluarga ini mencatat 7 kali belanja dapur sebulan. Solusinya bukan mengurangi jatah, tapi <strong>belanja mingguan dengan daftar</strong>: 7 kali belanja November ini total ${'Rp 2.640.000'}, di bawah rencana ${'Rp 2.800.000'}. Tanpa daftar, belanja yang sama biasanya tembus rencana.</p></details>
  <details><summary>Listrik dan transport melebihi anggaran — apakah kami gagal?</summary>
  <p>Tidak. Listrik lebih ${'Rp 18.000'} dan transport lebih ${'Rp 12.000'} — total lebih ${'Rp 30.000'} — sementara kategori lain menghemat ${'Rp 585.000'}. Anggaran bukan ujian lulus-gagal; yang penting total akhir: bulan ini sisa ${'Rp 555.000'}.</p></details>
  <details><summary>Berapa yang wajar untuk makan di luar?</summary>
  <p>Keluarga ini menganggarkan ${'Rp 900.000'} (5% pemasukan) dan memakai ${'Rp 865.000'} — 5 kali makan di luar sebulan, rata-rata ${'Rp 173.000'} sekali. Patokan yang sehat: 5–8% pemasukan, dan selalu dari kantong keinginan, bukan dari kantong kebutuhan.</p></details>
  <details><summary>Apakah situs ini menyimpan dataku di internet?</summary>
  <p>Tidak. Situs ini file statis tanpa satu pun network request — semua data tersimpan di perambanmu sendiri (localStorage) dan bisa direset kapan saja dari halaman <a href="#/transaksi">Buku Kas</a>.</p></details>`;
}
