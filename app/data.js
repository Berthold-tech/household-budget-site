// PundiKeluarga — satu sumber kebenaran angka.
// Semua total di situs dihitung dari data di file ini, bukan dari angka
// hardcode di HTML. Keluarga Mahendra, November 2026, Bekasi.
// Pemasukan 18.000.000 = rencana 18.000.000 (zero-based).
// Aktual 17.445.000 + sisa 555.000 = 18.000.000.

export const FAMILY = {
  name: 'Keluarga Mahendra',
  members: 'Andi & Sari Mahendra, Dimas (12 th), Kirana (8 th)',
  home: 'Kontrakan di Bekasi, Jawa Barat',
  month: 'November 2026',
  monthLabel: 'Nov 2026',
};

export const CATEGORIES = [
  // Kebutuhan — rencana 9.000.000
  { id: 'sewa', name: 'Sewa rumah', group: 'kebutuhan', plan: 2500000 },
  { id: 'dapur', name: 'Belanja dapur', group: 'kebutuhan', plan: 2800000 },
  { id: 'listrik', name: 'Listrik (PLN)', group: 'kebutuhan', plan: 450000 },
  { id: 'air', name: 'Air (PDAM)', group: 'kebutuhan', plan: 180000 },
  { id: 'internet', name: 'Internet + HP', group: 'kebutuhan', plan: 350000 },
  { id: 'transport', name: 'Transport', group: 'kebutuhan', plan: 900000 },
  { id: 'sekolah', name: 'Sekolah anak', group: 'kebutuhan', plan: 1200000 },
  { id: 'kesehatan', name: 'Kesehatan', group: 'kebutuhan', plan: 320000 },
  { id: 'perawatan-rumah', name: 'Perawatan rumah', group: 'kebutuhan', plan: 300000 },
  // Keinginan — rencana 5.400.000
  { id: 'makan-luar', name: 'Makan di luar & jajan', group: 'keinginan', plan: 900000 },
  { id: 'hiburan', name: 'Hiburan', group: 'keinginan', plan: 400000 },
  { id: 'pakaian', name: 'Pakaian & sepatu', group: 'keinginan', plan: 600000 },
  { id: 'liburan', name: 'Dana liburan', group: 'keinginan', plan: 800000 },
  { id: 'hobi', name: 'Hobi & hadiah', group: 'keinginan', plan: 500000 },
  { id: 'perawatan-diri', name: 'Perawatan diri', group: 'keinginan', plan: 450000 },
  { id: 'langganan', name: 'Langganan & gadget', group: 'keinginan', plan: 750000 },
  { id: 'uang-saku', name: 'Uang saku anak', group: 'keinginan', plan: 1000000 },
  // Tabungan & utang — rencana 3.600.000
  { id: 'dana-darurat', name: 'Dana darurat', group: 'tabungan', plan: 1500000 },
  { id: 'pendidikan', name: 'Tabungan pendidikan', group: 'tabungan', plan: 800000 },
  { id: 'cicilan', name: 'Cicilan motor', group: 'tabungan', plan: 900000 },
  { id: 'investasi', name: 'Investasi (reksa dana)', group: 'tabungan', plan: 400000 },
];

export const GROUP_LABELS = {
  kebutuhan: 'Kebutuhan',
  keinginan: 'Keinginan',
  tabungan: 'Tabungan & utang',
};

export const GROUP_PLAN = { kebutuhan: 9000000, keinginan: 5400000, tabungan: 3600000 };

// Pemasukan November 2026 — total 18.000.000
export const INCOME = [
  { id: 'inc-1', date: '2026-11-01', desc: 'Gaji Sari Mahendra (guru + les privat)', category: null, amount: 6200000, type: 'masuk' },
  { id: 'inc-2', date: '2026-11-25', desc: 'Gaji Andi Mahendra (staf logistik)', category: null, amount: 9500000, type: 'masuk' },
  { id: 'inc-3', date: '2026-11-29', desc: 'Laba bersih warung kelontong', category: null, amount: 2300000, type: 'masuk' },
];

// 40 transaksi belanja (jumlah per kategori = aktual kategori itu) +
// 5 alokasi (dana darurat, pendidikan, liburan, cicilan, investasi).
// Belanja 40 baris = 13.045.000; alokasi 5 baris = 4.400.000;
// total keluar = 17.445.000.
export const TRANSACTIONS = [
  // --- Pemasukan (3) ---
  ...INCOME,
  // --- Belanja (40) ---
  { id: 'tx-001', date: '2026-11-01', desc: 'Sewa rumah kontrakan', category: 'sewa', amount: 2500000, type: 'keluar' },
  { id: 'tx-002', date: '2026-11-01', desc: 'Netflix + Spotify (streaming)', category: 'hiburan', amount: 149000, type: 'keluar' },
  { id: 'tx-003', date: '2026-11-02', desc: 'Belanja mingguan Pasar Induk Bekasi', category: 'dapur', amount: 520000, type: 'keluar' },
  { id: 'tx-004', date: '2026-11-02', desc: 'Uang saku Dimas & Kirana sebulan', category: 'uang-saku', amount: 960000, type: 'keluar' },
  { id: 'tx-005', date: '2026-11-03', desc: 'Bensin Pertalite motor', category: 'transport', amount: 102000, type: 'keluar' },
  { id: 'tx-006', date: '2026-11-04', desc: 'Makan malam warteg keluarga', category: 'makan-luar', amount: 100000, type: 'keluar' },
  { id: 'tx-007', date: '2026-11-05', desc: 'Belanja sayur & lauk pasar', category: 'dapur', amount: 480000, type: 'keluar' },
  { id: 'tx-008', date: '2026-11-05', desc: 'Potong rambut keluarga', category: 'perawatan-diri', amount: 180000, type: 'keluar' },
  { id: 'tx-009', date: '2026-11-06', desc: 'Ojek online ke kantor', category: 'transport', amount: 90000, type: 'keluar' },
  { id: 'tx-010', date: '2026-11-06', desc: 'SPP Dimas & Kirana', category: 'sekolah', amount: 750000, type: 'keluar' },
  { id: 'tx-011', date: '2026-11-07', desc: 'Seragam sekolah Kirana', category: 'pakaian', amount: 220000, type: 'keluar' },
  { id: 'tx-012', date: '2026-11-08', desc: 'Jajan anak di kantin', category: 'makan-luar', amount: 130000, type: 'keluar' },
  { id: 'tx-013', date: '2026-11-09', desc: 'Belanja mingguan Super Indo', category: 'dapur', amount: 410000, type: 'keluar' },
  { id: 'tx-014', date: '2026-11-09', desc: 'Internet IndiHome', category: 'internet', amount: 275000, type: 'keluar' },
  { id: 'tx-015', date: '2026-11-10', desc: 'Bensin Pertalite', category: 'transport', amount: 120000, type: 'keluar' },
  { id: 'tx-016', date: '2026-11-10', desc: 'BPJS Kesehatan keluarga', category: 'kesehatan', amount: 210000, type: 'keluar' },
  { id: 'tx-017', date: '2026-11-11', desc: 'Servis kipas angin', category: 'perawatan-rumah', amount: 80000, type: 'keluar' },
  { id: 'tx-018', date: '2026-11-12', desc: 'Bioskop keluarga', category: 'hiburan', amount: 125000, type: 'keluar' },
  { id: 'tx-019', date: '2026-11-13', desc: 'Beras 25 kg + minyak goreng', category: 'dapur', amount: 365000, type: 'keluar' },
  { id: 'tx-020', date: '2026-11-14', desc: 'Makan siang resto keluarga', category: 'makan-luar', amount: 250000, type: 'keluar' },
  { id: 'tx-021', date: '2026-11-14', desc: 'Air PDAM', category: 'air', amount: 175000, type: 'keluar' },
  { id: 'tx-022', date: '2026-11-15', desc: 'Angkot + ojek anak sekolah', category: 'transport', amount: 150000, type: 'keluar' },
  { id: 'tx-023', date: '2026-11-15', desc: 'Buku & alat lukis Kirana', category: 'hobi', amount: 180000, type: 'keluar' },
  { id: 'tx-024', date: '2026-11-16', desc: 'Belanja mingguan pasar', category: 'dapur', amount: 320000, type: 'keluar' },
  { id: 'tx-025', date: '2026-11-17', desc: 'Pulsa & paket data HP', category: 'internet', amount: 75000, type: 'keluar' },
  { id: 'tx-026', date: '2026-11-18', desc: 'Token listrik PLN', category: 'listrik', amount: 468000, type: 'keluar' },
  { id: 'tx-027', date: '2026-11-18', desc: 'Les privat matematika Dimas', category: 'sekolah', amount: 450000, type: 'keluar' },
  { id: 'tx-028', date: '2026-11-19', desc: 'Sepatu sekolah Dimas', category: 'pakaian', amount: 320000, type: 'keluar' },
  { id: 'tx-029', date: '2026-11-20', desc: 'Bensin Pertamax', category: 'transport', amount: 200000, type: 'keluar' },
  { id: 'tx-030', date: '2026-11-20', desc: 'Langganan gym bulanan + aksesori HP', category: 'langganan', amount: 750000, type: 'keluar' },
  { id: 'tx-031', date: '2026-11-21', desc: 'Kopi + camilan akhir pekan', category: 'makan-luar', amount: 175000, type: 'keluar' },
  { id: 'tx-032', date: '2026-11-22', desc: 'Belanja mingguan + buah', category: 'dapur', amount: 295000, type: 'keluar' },
  { id: 'tx-033', date: '2026-11-22', desc: 'Sabun, sampo & skincare', category: 'perawatan-diri', amount: 210000, type: 'keluar' },
  { id: 'tx-034', date: '2026-11-23', desc: 'Obat & vitamin apotek', category: 'kesehatan', amount: 75000, type: 'keluar' },
  { id: 'tx-035', date: '2026-11-24', desc: 'Tiket bioskop + popcorn', category: 'hiburan', amount: 106000, type: 'keluar' },
  { id: 'tx-036', date: '2026-11-25', desc: 'Cat dinding + perbaikan keran', category: 'perawatan-rumah', amount: 130000, type: 'keluar' },
  { id: 'tx-037', date: '2026-11-26', desc: 'Bensin + parkir', category: 'transport', amount: 250000, type: 'keluar' },
  { id: 'tx-038', date: '2026-11-27', desc: 'Belanja dapur akhir bulan', category: 'dapur', amount: 250000, type: 'keluar' },
  { id: 'tx-039', date: '2026-11-28', desc: 'Makan malam ayam geprek', category: 'makan-luar', amount: 210000, type: 'keluar' },
  { id: 'tx-040', date: '2026-11-29', desc: 'Hadiah ulang tahun tetangga', category: 'hobi', amount: 240000, type: 'keluar' },
  // --- Alokasi / pembayaran (5) ---
  { id: 'tx-041', date: '2026-11-02', desc: 'Setor dana darurat', category: 'dana-darurat', amount: 1500000, type: 'alokasi' },
  { id: 'tx-042', date: '2026-11-03', desc: 'Setor tabungan pendidikan', category: 'pendidikan', amount: 800000, type: 'alokasi' },
  { id: 'tx-043', date: '2026-11-04', desc: 'Setor dana liburan Yogyakarta', category: 'liburan', amount: 800000, type: 'alokasi' },
  { id: 'tx-044', date: '2026-11-05', desc: 'Cicilan motor bulan ke-7', category: 'cicilan', amount: 900000, type: 'alokasi' },
  { id: 'tx-045', date: '2026-11-10', desc: 'Beli reksa dana pasar uang', category: 'investasi', amount: 400000, type: 'alokasi' },
];

// Tagihan November 2026 — 8 tagihan, semua lunas, total 5.427.000.
// Tiap tagihan adalah transaksi di buku kas dengan jumlah yang sama.
export const BILLS_NOV = [
  { id: 'bill-1', name: 'Sewa rumah', amount: 2500000, due: '2026-11-01', paid: '2026-11-01', status: 'lunas' },
  { id: 'bill-2', name: 'Cicilan motor', amount: 900000, due: '2026-11-05', paid: '2026-11-05', status: 'lunas' },
  { id: 'bill-3', name: 'SPP sekolah (Dimas & Kirana)', amount: 750000, due: '2026-11-07', paid: '2026-11-06', status: 'lunas' },
  { id: 'bill-4', name: 'Internet IndiHome', amount: 275000, due: '2026-11-10', paid: '2026-11-09', status: 'lunas' },
  { id: 'bill-5', name: 'BPJS Kesehatan', amount: 210000, due: '2026-11-10', paid: '2026-11-10', status: 'lunas' },
  { id: 'bill-6', name: 'Air PDAM', amount: 175000, due: '2026-11-15', paid: '2026-11-14', status: 'lunas' },
  { id: 'bill-7', name: 'Listrik PLN', amount: 468000, due: '2026-11-20', paid: '2026-11-18', status: 'lunas' },
  { id: 'bill-8', name: 'Streaming (Netflix + Spotify)', amount: 149000, due: '2026-11-28', paid: '2026-11-28', status: 'lunas' },
];

// Tagihan Desember mendatang — total 4.150.000
export const BILLS_DEC = [
  { id: 'bill-d1', name: 'Sewa rumah', amount: 2500000, due: '2026-12-01', paid: null, status: 'menunggu' },
  { id: 'bill-d2', name: 'Cicilan motor', amount: 900000, due: '2026-12-05', paid: null, status: 'menunggu' },
  { id: 'bill-d3', name: 'SPP sekolah (Dimas & Kirana)', amount: 750000, due: '2026-12-07', paid: null, status: 'menunggu' },
];

// Tujuan tabungan — total terkumpul 20.150.000
export const GOALS = [
  { id: 'goal-1', name: 'Dana darurat — tahap 1', note: 'Tahap 1 = 2 bulan kebutuhan pokok (2 × Rp 9.000.000)', target: 18000000, saved: 9750000, monthly: 1500000, finish: 'Mei 2027' },
  { id: 'goal-2', name: 'Uang pangkal SMP Dimas', note: 'Dibutuhkan saat Dimas masuk SMP, Juli 2027', target: 12000000, saved: 7200000, monthly: 800000, finish: 'Mei 2027' },
  { id: 'goal-3', name: 'Liburan keluarga ke Yogyakarta', note: 'Kereta + penginapan 3 malam, 4 orang', target: 4000000, saved: 3200000, monthly: 800000, finish: 'Des 2026' },
];

// Rekening & kekayaan bersih per 29 Nov 2026 — aset 26.255.000, utang 5.400.000, bersih 20.855.000
export const ACCOUNTS = [
  { name: 'Rekening utama', balance: 3420000 },
  { name: 'Rekening dana darurat', balance: 9750000 },
  { name: 'Tabungan pendidikan', balance: 7200000 },
  { name: 'Tabungan liburan', balance: 3200000 },
  { name: 'Dompet tunai', balance: 285000 },
  { name: 'Reksa dana', balance: 2400000 },
];
export const DEBT = { name: 'Sisa utang cicilan motor (6 × Rp 900.000)', balance: 5400000 };

// Tren 6 bulan Jun–Nov 2026 — total tabungan 4.055.000
export const TREND = [
  { month: 'Jun 2026', income: 17400000, spent: 16980000, saved: 420000 },
  { month: 'Jul 2026', income: 18000000, spent: 17120000, saved: 880000 },
  { month: 'Agu 2026', income: 18000000, spent: 17640000, saved: 360000 },
  { month: 'Sep 2026', income: 18200000, spent: 17050000, saved: 1150000 },
  { month: 'Okt 2026', income: 18000000, spent: 17310000, saved: 690000 },
  { month: 'Nov 2026', income: 18000000, spent: 17445000, saved: 555000 },
];

// Ringkasan bulan lampau untuk pengalih bulan di halaman Anggaran
// (hanya ringkasan — rincian kategori tersimpan untuk November 2026).
export const PAST_MONTHS = [
  { key: '2026-06', label: 'Juni 2026', income: 17400000, spent: 16980000, saved: 420000 },
  { key: '2026-07', label: 'Juli 2026', income: 18000000, spent: 17120000, saved: 880000 },
  { key: '2026-08', label: 'Agustus 2026', income: 18000000, spent: 17640000, saved: 360000 },
  { key: '2026-09', label: 'September 2026', income: 18200000, spent: 17050000, saved: 1150000 },
  { key: '2026-10', label: 'Oktober 2026', income: 18000000, spent: 17310000, saved: 690000 },
  { key: '2026-11', label: 'November 2026', income: 18000000, spent: 17445000, saved: 555000 },
];
