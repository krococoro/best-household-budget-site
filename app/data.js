// Data contoh Keluarga Prasetyo, Jakarta — November 2026.
// Semua angka konsisten satu sama lain: total aktual per kategori dihitung
// dari daftar transaksi di bawah, dan total pengeluaran sama dengan jumlahnya.
export const HOUSEHOLD = {
  name: 'Keluarga Prasetyo',
  city: 'Jakarta',
  members: 'Andi (ayah), Sari (ibu), dan dua anak',
  monthLabel: 'November 2026',
};

export const INCOME = [
  { source: 'Gaji Andi — staf logistik', date: '2026-11-25', amount: 12500000 },
  { source: 'Gaji Sari — guru honorer', date: '2026-11-25', amount: 7800000 },
  { source: 'Usaha sampingan — jualan kue', date: '2026-11-30', amount: 2300000 },
];

export const CATEGORIES = [
  { id: 'hunian', name: 'Hunian', color: '#0b5d4e', budget: 4500000 },
  { id: 'makanan', name: 'Makanan & Belanja', color: '#d97706', budget: 5000000 },
  { id: 'transportasi', name: 'Transportasi', color: '#2563eb', budget: 1800000 },
  { id: 'utilitas', name: 'Utilitas', color: '#0891b2', budget: 1500000 },
  { id: 'pendidikan', name: 'Pendidikan Anak', color: '#7c3aed', budget: 2500000 },
  { id: 'kesehatan', name: 'Kesehatan', color: '#db2777', budget: 800000 },
  { id: 'hiburan', name: 'Hiburan & Gaya Hidup', color: '#ea580c', budget: 1200000 },
  { id: 'tabungan', name: 'Tabungan & Investasi', color: '#15803d', budget: 4000000 },
  { id: 'darurat', name: 'Dana Darurat', color: '#65a30d', budget: 1300000 },
];

// Transaksi November 2026. Jumlah per kategori:
// Hunian 4.500.000 · Makanan 4.620.000 · Transportasi 1.945.000 ·
// Utilitas 1.385.000 · Pendidikan 2.500.000 · Kesehatan 640.000 ·
// Hiburan 1.310.000 · Tabungan 4.000.000 · Dana Darurat 1.300.000.
// Total pengeluaran: Rp 22.200.000 dari pemasukan Rp 22.600.000.
export const TRANSACTIONS = [
  { date: '2026-11-01', desc: 'Sewa rumah bulanan', cat: 'hunian', amount: 4500000 },
  { date: '2026-11-01', desc: 'SPP sekolah anak', cat: 'pendidikan', amount: 2500000 },
  { date: '2026-11-02', desc: 'Bensin Pertalite', cat: 'transportasi', amount: 150000 },
  { date: '2026-11-03', desc: 'Belanja pasar pagi', cat: 'makanan', amount: 485000 },
  { date: '2026-11-04', desc: 'Tol Jagorawi', cat: 'transportasi', amount: 85000 },
  { date: '2026-11-05', desc: 'BPJS Kesehatan keluarga', cat: 'kesehatan', amount: 385000 },
  { date: '2026-11-05', desc: 'Transfer ke tabungan', cat: 'tabungan', amount: 2000000 },
  { date: '2026-11-05', desc: 'Parkir mal', cat: 'transportasi', amount: 45000 },
  { date: '2026-11-06', desc: 'Belanja supermarket', cat: 'makanan', amount: 620000 },
  { date: '2026-11-08', desc: 'Pesan antar makanan', cat: 'makanan', amount: 96000 },
  { date: '2026-11-09', desc: 'Bensin Pertalite', cat: 'transportasi', amount: 150000 },
  { date: '2026-11-09', desc: 'Bioskop keluarga', cat: 'hiburan', amount: 210000 },
  { date: '2026-11-10', desc: 'Belanja pasar pagi', cat: 'makanan', amount: 512000 },
  { date: '2026-11-10', desc: 'Internet rumah', cat: 'utilitas', amount: 355000 },
  { date: '2026-11-10', desc: 'Transfer ke dana darurat', cat: 'darurat', amount: 1300000 },
  { date: '2026-11-11', desc: 'Ojek daring ke kantor', cat: 'transportasi', amount: 68000 },
  { date: '2026-11-12', desc: 'Pulsa dan paket data', cat: 'utilitas', amount: 78000 },
  { date: '2026-11-12', desc: 'Buku pelajaran anak', cat: 'hiburan', amount: 185000 },
  { date: '2026-11-13', desc: 'Belanja supermarket', cat: 'makanan', amount: 598000 },
  { date: '2026-11-13', desc: 'Tol Jagorawi', cat: 'transportasi', amount: 95000 },
  { date: '2026-11-14', desc: 'Apotek — obat flu', cat: 'kesehatan', amount: 125000 },
  { date: '2026-11-15', desc: 'Makan keluarga di luar', cat: 'makanan', amount: 285000 },
  { date: '2026-11-15', desc: 'Air PDAM', cat: 'utilitas', amount: 212000 },
  { date: '2026-11-16', desc: 'Bensin Pertalite', cat: 'transportasi', amount: 150000 },
  { date: '2026-11-16', desc: 'Nongkrong bersama teman', cat: 'hiburan', amount: 145000 },
  { date: '2026-11-17', desc: 'Belanja pasar pagi', cat: 'makanan', amount: 470000 },
  { date: '2026-11-18', desc: 'Servis motor berkala', cat: 'transportasi', amount: 325000 },
  { date: '2026-11-18', desc: 'Langganan streaming film', cat: 'hiburan', amount: 54000 },
  { date: '2026-11-19', desc: 'Mainan edukasi anak', cat: 'hiburan', amount: 260000 },
  { date: '2026-11-20', desc: 'Pesan antar makanan', cat: 'makanan', amount: 112000 },
  { date: '2026-11-20', desc: 'Listrik PLN', cat: 'utilitas', amount: 685000 },
  { date: '2026-11-20', desc: 'Parkir mal', cat: 'transportasi', amount: 52000 },
  { date: '2026-11-20', desc: 'Transfer ke deposito', cat: 'tabungan', amount: 2000000 },
  { date: '2026-11-21', desc: 'Dokter gigi anak', cat: 'kesehatan', amount: 130000 },
  { date: '2026-11-22', desc: 'Gas LPG 12 kg', cat: 'utilitas', amount: 55000 },
  { date: '2026-11-23', desc: 'Belanja supermarket', cat: 'makanan', amount: 645000 },
  { date: '2026-11-23', desc: 'Bensin Pertalite', cat: 'transportasi', amount: 150000 },
  { date: '2026-11-24', desc: 'Belanja pasar pagi', cat: 'makanan', amount: 498000 },
  { date: '2026-11-25', desc: 'Tol Jagorawi', cat: 'transportasi', amount: 110000 },
  { date: '2026-11-25', desc: 'Langganan gym bulanan', cat: 'hiburan', amount: 150000 },
  { date: '2026-11-27', desc: 'Pesan antar makanan', cat: 'makanan', amount: 89000 },
  { date: '2026-11-27', desc: 'Ojek daring ke kantor', cat: 'transportasi', amount: 75000 },
  { date: '2026-11-28', desc: 'Karaoke keluarga', cat: 'hiburan', amount: 306000 },
  { date: '2026-11-29', desc: 'Makan di luar — akhir pekan', cat: 'makanan', amount: 210000 },
  { date: '2026-11-29', desc: 'Bensin Pertalite', cat: 'transportasi', amount: 150000 },
  { date: '2026-11-30', desc: 'Parkir mal', cat: 'transportasi', amount: 40000 },
  { date: '2026-11-30', desc: 'Langganan parkir kantor', cat: 'transportasi', amount: 300000 },
];

// Ringkasan Oktober 2026 untuk perbandingan di Perencana.
export const OCTOBER_ACTUAL = {
  hunian: 4500000,
  makanan: 4480000,
  transportasi: 1820000,
  utilitas: 1410000,
  pendidikan: 2500000,
  kesehatan: 715000,
  hiburan: 1195000,
  tabungan: 4000000,
  darurat: 1300000,
};

// Tren pengeluaran enam bulan terakhir (juta rupiah).
export const TREND = [
  { label: 'Jun 26', spending: 20900000 },
  { label: 'Jul 26', spending: 21400000 },
  { label: 'Agu 26', spending: 22050000 },
  { label: 'Sep 26', spending: 21600000 },
  { label: 'Okt 26', spending: 21920000 },
  { label: 'Nov 26', spending: 22200000 },
];

export const BILLS = [
  { name: 'SPP Sekolah Anak', due: '2026-11-01', amount: 2500000, paid: true },
  { name: 'BPJS Kesehatan', due: '2026-11-05', amount: 385000, paid: true },
  { name: 'Iuran RT/RW', due: '2026-11-07', amount: 50000, paid: true },
  { name: 'Internet Rumah', due: '2026-11-10', amount: 355000, paid: true },
  { name: 'Pulsa & Paket Data', due: '2026-11-12', amount: 78000, paid: true },
  { name: 'Air PDAM', due: '2026-11-15', amount: 212000, paid: true },
  { name: 'Langganan Streaming Film', due: '2026-11-18', amount: 54000, paid: true },
  { name: 'Listrik PLN', due: '2026-11-20', amount: 685000, paid: true },
  { name: 'Cicilan Motor', due: '2026-11-25', amount: 1150000, paid: false },
  { name: 'Asuransi Jiwa', due: '2026-11-28', amount: 620000, paid: false },
];

export const GOALS = [
  { id: 'darurat', name: 'Dana Darurat', target: 30000000, saved: 18450000, monthly: 1300000, note: 'Enam bulan pengeluaran pokok, untuk keadaan tak terduga.' },
  { id: 'liburan', name: 'Liburan Keluarga ke Yogyakarta', target: 12000000, saved: 7200000, monthly: 600000, note: 'Tiket kereta, hotel tiga malam, dan wisata untuk empat orang.' },
  { id: 'rumah', name: 'DP Rumah Pertama', target: 150000000, saved: 42000000, monthly: 2500000, note: 'Uang muka 20% rumah tipe 45 di pinggiran Jakarta.' },
  { id: 'laptop', name: 'Laptop untuk Anak', target: 9000000, saved: 6750000, monthly: 500000, note: 'Laptop belajar untuk tugas sekolah dan kursus daring.' },
];
