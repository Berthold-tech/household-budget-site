# PundiKeluarga — Anggaran Rumah Tangga Keluarga Mahendra

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Berthold-tech/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Berthold-tech/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Situs anggaran rumah tangga **Keluarga Mahendra** (Andi & Sari, Dimas 12 th,
Kirana 8 th — kontrakan di Bekasi), November 2026. File statis, tanpa build
step, tanpa satu pun network request, tanpa framework — vanilla JS + SVG
murni. Buka `app/index.html` di peramban desktop atau ponsel.

## Angka yang konsisten end-to-end

Semua halaman membaca satu sumber kebenaran yang sama (`app/data.js`) dan
semua total dihitung dari data, bukan hardcode di HTML:

- **Pemasukan Rp 18.000.000** = total rencana (zero-based): kebutuhan
  Rp 9.000.000 (50%) · keinginan Rp 5.400.000 (30%) · tabungan & utang
  Rp 3.600.000 (20%)
- **Aktual Rp 17.445.000** (kebutuhan 8.740.000 + keinginan 5.105.000 +
  tabungan 3.600.000) + **sisa Rp 555.000** = pemasukan
- **Buku kas 48 baris** (3 pemasukan · 40 belanja · 5 alokasi) — jumlah
  transaksi per kategori sama persis dengan kolom Aktual di Anggaran
- **8 tagihan November lunas, total Rp 5.427.000**; 3 tagihan Desember
  mendatang Rp 4.150.000
- **3 tujuan tabungan, terkumpul Rp 20.150.000** (dana darurat 54%,
  uang pangkal SMP 60%, liburan Yogyakarta 80%)
- **Kekayaan bersih Rp 20.855.000** (aset 26.255.000 − sisa cicilan motor
  5.400.000)
- **Tren 6 bulan** (Jun–Nov 2026): total tabungan Rp 4.055.000; September
  paling hemat, Agustus paling boros

## Halaman (8, semua lewat link di navigasi)

- **Dasbor** — ringkasan bulan, kartu 50/30/20, donat alokasi, batang
  pengeluaran per kategori, tagihan mendatang, progres 3 tujuan
- **Buku Kas** — 48 baris, filter kategori + jenis + pencarian teks,
  tambah transaksi (menghitung ulang semua total), hapus transaksi,
  tersimpan di localStorage dengan tombol reset
- **Anggaran** — 21 kategori: rencana vs aktual vs selisih + progress bar;
  pengalih bulan Jun–Nov (bulan lampau tampil sebagai ringkasan, tanpa
  angka kategori karangan) + perencana 50/30/20
- **Tagihan** — 8 tagihan November lunas + 3 tagihan Desember yang bisa
  ditandai lunas (status & total langsung berubah)
- **Tabungan & Tujuan** — 3 tujuan + rekening & kekayaan bersih
- **Kalkulator** — 50/30/20, dana darurat, pelunasan cicilan motor, dan
  aman-dibelanjakan per hari; semuanya menghitung dari input
- **Laporan** — grafik garis tren 6 bulan, rata-rata, bulan paling
  hemat/boros, tabel 6 bulan
- **Panduan** — 3 panduan orisinal (zero-based 15 menit, amplop digital,
  dana darurat tahap 1) + FAQ

## Jalankan

```sh
node serve.ts        # http://localhost:8080
```

## Build dossier

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library saja) menyalin `app/` dan
`screenshots/` ke direktori output dan menulis `dossier.json`. Dua run
menghasilkan byte yang identik (deterministik).

## Catatan data

Keluarga Mahendra adalah keluarga fiktif. Semua angka November 2026
saling konsisten (lihat daftar di atas); persentase 50/30/20 dibulatkan
ke 1 desimal. Hanya 2 kategori melebihi anggaran: Listrik +Rp 18.000 dan
Transport +Rp 12.000.
