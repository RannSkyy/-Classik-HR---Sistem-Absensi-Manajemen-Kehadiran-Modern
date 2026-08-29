import { EmployeeProfile, AppModuleItem, AnnouncementItem, AttendanceRecord } from '../types';

export const initialEmployee: EmployeeProfile = {
  name: 'Carlene Lim',
  fullName: 'Carlene L. Haris',
  role: 'UI/UX Designer',
  employeeId: '12306005',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
  companyName: 'PT. Classik Creactive',
  locationName: 'CoHive Menara Tekno',
  locationAddress: 'CoHive Menara Tekno, Jl. H. Fachrudin No.19, RT.1/RW.7, Kebon Sirih, Tanah Abang, Central Jakarta City, Jakarta 10250',
  clockInTime: '07:58:55',
  clockOutTime: null,
  status: 'present',
};

export const samplePortraits = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&auto=format&fit=crop&q=80',
];

export const appModules: AppModuleItem[] = [
  {
    id: 'absensi',
    name: 'Absensi',
    iconName: 'Clock',
    bgColor: 'bg-amber-50 text-amber-500 border-amber-100',
    iconColor: '#F59E0B',
    description: 'Catat kehadiran selfie biometrik AI dengan radius geofencing presisi.',
    badge: 'Utama',
    category: 'attendance',
    details: {
      title: 'Modul Absensi Biometrik & Geolocation',
      summary: 'Sistem presensi digital berkecepatan tinggi dengan validasi wajah (Liveness Detection AI) dan radius kantor fleksibel.',
      capabilities: [
        'Anti-Fake GPS & Anti Mock Location Shield',
        'Deteksi Liveness Wajah 3D tanpa manipulasi foto',
        'Mendukung Multi-branch Geofencing & WFH Flexible Radius',
        'Sinkronisasi instan ke dashboard HR dan sistem payroll'
      ],
      stats: [
        { label: 'Akurasi Wajah', value: '99.98%' },
        { label: 'Kecepatan Validasi', value: '<0.8 dtk' },
      ]
    }
  },
  {
    id: 'manajemen-kehadiran',
    name: 'Manajemen Kehadiran',
    iconName: 'Edit3',
    bgColor: 'bg-emerald-50 text-emerald-500 border-emerald-100',
    iconColor: '#10B981',
    description: 'Kelola jadwal shift, cuti tahunan, izin sakit, dan rekapitulasi kehadiran.',
    badge: 'HRIS',
    category: 'attendance',
    details: {
      title: 'Manajemen Shift & Pengajuan Izin / Cuti',
      summary: 'Otomatisasi pengajuan cuti, pergantian shift, dan persetujuan multi-tingkat langsung dari genggaman.',
      capabilities: [
        'Pengajuan cuti, sakit (dengan upload surat dokter), dan izin',
        'Penyusunan jadwal shift dinamis (Roster Shift 24/7)',
        'Approval bertingkat (Supervisor, Manager, HRD)',
        'Pemberitahuan push notifikasi real-time'
      ],
      stats: [
        { label: 'Efisiensi Approval', value: '+85%' },
        { label: 'Kategori Izin', value: '12+ Jenis' },
      ]
    }
  },
  {
    id: 'talent',
    name: 'Talent',
    iconName: 'Briefcase',
    bgColor: 'bg-pink-50 text-pink-500 border-pink-100',
    iconColor: '#EC4899',
    description: 'Evaluasi KPI, KPI tracking, penilaian performa, dan talent pool internal.',
    badge: 'Performa',
    category: 'hr',
    details: {
      title: 'Talent Management & Performance KPI',
      summary: 'Pantau kinerja tim dengan matriks KPI terukur, feedback 360 derajat, dan jenjang karier transparan.',
      capabilities: [
        'Penetapan OKR / KPI berkala dan self-assessment',
        'Review kinerja kuartalan & tahunan (360 Degree Feedback)',
        'Pemetaan 9-Box Grid Talent Matrix',
        'Portofolio sertifikasi & pencapaian karyawan'
      ],
      stats: [
        { label: 'Peningkatan Retensi', value: '+40%' },
        { label: 'Kesesuaian Target', value: '94%' },
      ]
    }
  },
  {
    id: 'report',
    name: 'Report',
    iconName: 'FileText',
    bgColor: 'bg-blue-50 text-blue-500 border-blue-100',
    iconColor: '#3B82F6',
    description: 'Laporan rekapitulasi kehadiran, keterlambatan, dan ekspor data gaji.',
    badge: 'Analytics',
    category: 'attendance',
    details: {
      title: 'Laporan Kehadiran & Analisis Produktivitas',
      summary: 'Hasilkan rekap kehadiran komprehensif siap cetak dan ekspor format CSV/Excel/PDF dalam 1 klik.',
      capabilities: [
        'Laporan real-time kehadiran harian, mingguan, & bulanan',
        'Analisis tingkat keterlambatan & kepatuhan jam kerja',
        'Integrasi langsung dengan software Payroll (BCA, Mandiri, dll)',
        'Grafik tren produktivitas departemen'
      ],
      stats: [
        { label: 'Format Ekspor', value: 'Excel, PDF, CSV' },
        { label: 'Kecepatan Olah', value: 'Real-time' },
      ]
    }
  },
  {
    id: 'spaces',
    name: 'Spaces',
    iconName: 'LayoutGrid',
    bgColor: 'bg-amber-50 text-amber-600 border-amber-100',
    iconColor: '#D97706',
    description: 'Reservasi ruang rapat (meeting room), meja hot-desking, dan fasilitas kantor.',
    badge: 'Office',
    category: 'operations',
    details: {
      title: 'Smart Workspace & Meeting Room Booking',
      summary: 'Sistem pemesanan ruang rapat dan meja kerja fleksibel dengan QR code scanner.',
      capabilities: [
        'Ketersediaan live status ruang rapat dengan jadwal terintegrasi',
        'Check-in ruangan menggunakan scan QR code',
        'Fasilitas reminder notifikasi sebelum rapat dimulai',
        'Manajemen konsumsi dan peralatan multimedia ruangan'
      ],
      stats: [
        { label: 'Kapasitas Ruangan', value: '50+ Ruang' },
        { label: 'Zero Conflict', value: '100% Bebas Bentrok' },
      ]
    }
  },
  {
    id: 'lembur',
    name: 'Lembur',
    iconName: 'Clock8',
    bgColor: 'bg-teal-50 text-teal-600 border-teal-100',
    iconColor: '#0D9488',
    description: 'Pengajuan surat perintah lembur (SPL) dan perhitungan upah lembur otomatis.',
    badge: 'Overtime',
    category: 'attendance',
    details: {
      title: 'Pengajuan & Perhitungan Upah Lembur (Overtime)',
      summary: 'Perhitungan tarif upah lembur sesuai regulasi ketenagakerjaan RI secara otomatis.',
      capabilities: [
        'Pengajuan lembur pra & pasca kerja dengan lampiran tugas',
        'Perhitungan rumus Depnaker otomatis (1.5x dan 2x upah sejam)',
        'Verifikasi geolokasi saat jam lembur berlangsung',
        'Sinkronisasi otomatis ke slip gaji bulanan'
      ],
      stats: [
        { label: 'Standar UU', value: 'PP 35/2021' },
        { label: 'Akurasi Hitung', value: '100%' },
      ]
    }
  },
  {
    id: 'reimburse',
    name: 'Reimburse',
    iconName: 'Users',
    bgColor: 'bg-rose-50 text-rose-500 border-rose-100',
    iconColor: '#F43F5E',
    description: 'Klaim biaya operasional, transportasi, makan, dan medis dengan scan struk.',
    badge: 'Klaim',
    category: 'finance',
    details: {
      title: 'Manajemen Reimbursement & Expense Claim',
      summary: 'Klaim biaya kerja tanpa repot nota kertas fisik; cukup foto struk dan kirim persetujuan.',
      capabilities: [
        'OCR scan otomatis membaca nominal struk & tanggal',
        'Plafon tunjangan medis dan operasional per jabatan',
        'Pencairan dana langsung ke rekening karyawan',
        'Riwayat audit trail komprehensif'
      ],
      stats: [
        { label: 'Waktu Proses', value: '1x24 Jam' },
        { label: 'Akurasi OCR', value: '98.5%' },
      ]
    }
  },
  {
    id: 'fasilitas',
    name: 'Fasilitas',
    iconName: 'Car',
    bgColor: 'bg-sky-50 text-sky-500 border-sky-100',
    iconColor: '#0EA5E9',
    description: 'Peminjaman kendaraan operasional, laptop kantor, dan inventaris perusahaan.',
    badge: 'Aset',
    category: 'operations',
    details: {
      title: 'Peminjaman Aset & Fasilitas Operasional',
      summary: 'Kontrol penggunaan kendaraan kantor, perangkat kerja, dan peminjaman alat dengan barcode.',
      capabilities: [
        'Peminjaman mobil/motor operasional kantor dengan jadwal sopir',
        'Inventarisasi laptop, monitor, dan perlengkapan kerja',
        'Pencatatan kondisi fisik awal dan akhir peminjaman',
        'Pengingat masa servis dan pengembalian aset'
      ],
      stats: [
        { label: 'Pelacakan Aset', value: 'Barcode/QR' },
        { label: 'Tingkat Kehilangan', value: '0%' },
      ]
    }
  },
  {
    id: 'pinjaman',
    name: 'Pinjaman',
    iconName: 'CreditCard',
    bgColor: 'bg-amber-50 text-amber-600 border-amber-100',
    iconColor: '#D97706',
    description: 'Koperasi karyawan dan program pinjaman darurat perusahaan dengan bunga ringan.',
    badge: 'Finansial',
    category: 'finance',
    details: {
      title: 'Pinjaman Karyawan & Dana Koperasi',
      summary: 'Solusi finansial darurat karyawan yang terpercaya dengan cicilan potong gaji transparan.',
      capabilities: [
        'Simulasi cicilan dan tenor pinjaman (3, 6, 12 bulan)',
        'Persetujuan otomatis berbasis masa kerja dan histori kredit internal',
        'Pemotongan otomatis di slip gaji tanpa risiko tunggakan',
        'Monitoring sisa pokok pinjaman secara real-time'
      ],
      stats: [
        { label: 'Proses Cair', value: '< 2 Hari' },
        { label: 'Bunga Ringan', value: 'Mulai 0%' },
      ]
    }
  },
  {
    id: 'kasbon',
    name: 'Kasbon',
    iconName: 'Wallet',
    bgColor: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    iconColor: '#059669',
    description: 'Earned Wage Access (EWA) tarik gaji lebih awal sebelum tanggal gajian resmi.',
    badge: 'EWA Instant',
    category: 'finance',
    details: {
      title: 'Kasbon Digital / Earned Wage Access (EWA)',
      summary: 'Tarik sebagian gaji yang sudah dihasilkan kapan saja saat kebutuhan darurat tanpa beban utang.',
      capabilities: [
        'Tarik upah proporsional sesuai jumlah hari kerja aktif',
        'Pencairan instan 24/7 ke rekening bank / e-wallet',
        'Bukan pinjaman berbunga, hanya penarikan hak gaji lebih awal',
        'Rekonsiliasi otomatis saat penggajian akhir bulan'
      ],
      stats: [
        { label: 'Kecepatan Transfer', value: 'Instant (<5 Menit)' },
        { label: 'Kepuasan Staf', value: '98%' },
      ]
    }
  }
];

export const sampleAnnouncements: AnnouncementItem[] = [
  {
    id: 'ann-1',
    title: 'Semarak Peringatan Kemerdekaan HUT RI: Lomba Panjat Pinang & Kebersamaan PT. Classik',
    category: 'Acara Kantor',
    date: 'Rabu, 27 Sep 2023',
    imageUrl: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&auto=format&fit=crop&q=80',
    excerpt: 'Dokumentasi kemeriahan perayaan kemerdekaan RI bersama seluruh jajaran manajemen dan staf PT. Classik Creactive.',
    content: 'Dalam rangka mempererat solidaritas dan kebersamaan seluruh tim PT. Classik Creactive, kita sukses menyelenggarakan serangkaian perlombaan tradisional mulai dari panjat pinang, balap karung, hingga kompetisi kreativitas antar divisi. Terima kasih atas partisipasi aktif seluruh staf!',
    author: 'HR Committee PT. Classik Creactive',
    likes: 142,
  },
  {
    id: 'ann-2',
    title: 'Kebijakan Fleksibilitas Kerja Hybrid & Pembaruan Radius Geofencing CoHive Menara Tekno',
    category: 'Kebijakan HR',
    date: 'Senin, 25 Sep 2023',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=80',
    excerpt: 'Pembaruan radius absensi mobile sebesar 100 meter di area CoHive Menara Tekno Lantai 19.',
    content: 'Untuk menunjang kenyamanan check-in karyawan yang bekerja di CoHive Menara Tekno, sistem telah memperluas toleransi radius GPS geofencing menjadi 100 meter serta mengaktifkan mode presensi WFH terverifikasi.',
    author: 'People Operations',
    likes: 98,
  },
  {
    id: 'ann-3',
    title: 'Townhall Q3 2023: Peluncuran Fitur Baru Kasbon EWA & Peminjaman Fasilitas Perusahaan',
    category: 'Townhall',
    date: 'Jumat, 22 Sep 2023',
    imageUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&auto=format&fit=crop&q=80',
    excerpt: 'Pengenalan kemudahan akses keuangan karyawan melalui fitur Kasbon langsung di aplikasi.',
    content: 'Manajemen dengan bangga merilis fitur Earned Wage Access (EWA) yang memungkinkan karyawan mencairkan gaji proporsional secara instan sebelum tanggal 25 tiap bulannya.',
    author: 'Board of Directors',
    likes: 215,
  }
];

export const initialAttendanceRecords: AttendanceRecord[] = [
  {
    id: 'rec-1',
    employeeName: 'Carlene Lim',
    type: 'in',
    timestamp: '27 Sep 2023, 07:58:55 WIB',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    location: 'CoHive Menara Tekno, Tanah Abang, Jakarta Pusat',
    verifiedBiometric: true,
  },
  {
    id: 'rec-2',
    employeeName: 'Reza Pratama',
    type: 'in',
    timestamp: '27 Sep 2023, 08:12:10 WIB',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    location: 'CoHive Menara Tekno, Tanah Abang, Jakarta Pusat',
    verifiedBiometric: true,
  },
  {
    id: 'rec-3',
    employeeName: 'Siti Nurhaliza',
    type: 'in',
    timestamp: '27 Sep 2023, 08:24:45 WIB',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
    location: 'Cabang SCBD Equity Tower, Jakarta Selatan',
    verifiedBiometric: true,
  },
];

export const trustedCompanies = [
  { name: 'PT. Classik Creactive', logo: 'CC' },
  { name: 'Gojek Logistics Hub', logo: 'GL' },
  { name: 'Tokopedia Merchant Care', logo: 'TM' },
  { name: 'Bank Central Asia (BCA)', logo: 'BCA' },
  { name: 'Telkom Digital Solution', logo: 'TDS' },
  { name: 'Astra Otoparts', logo: 'AO' },
  { name: 'Kalbe Farma Group', logo: 'KF' },
  { name: 'CoHive Coworking', logo: 'CH' },
];

export const clientReviews = [
  {
    name: 'Dimas Wicaksono',
    role: 'Head of People & Culture',
    company: 'PT. Nusantara Digital',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    comment: 'Classik HR mengeliminasi 100% kecurangan titip absen dan fake GPS di 14 kantor cabang kami. Kecepatan verifikasi selfie di bawah 1 detik sangat memuaskan karyawan.',
    rating: 5,
  },
  {
    name: 'Amanda Kusuma',
    role: 'HR Manager',
    company: 'Fintech Maju Sejahtera',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    comment: 'Fitur kasbon instan (EWA) dan reimbursement dengan scan struk membuat administrasi bulanan yang tadinya memakan waktu 4 hari kini selesai hanya dalam 30 menit.',
    rating: 5,
  },
  {
    name: 'Budi Santoso',
    role: 'Chief Operating Officer',
    company: 'Logistik Cepat Pratama',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    comment: 'Sangat cocok untuk tim lapangan dan driver logistik yang bergerak dinamis. Geofencing radius dan rekapitulasi lembur otomatisnya sangat akurat.',
    rating: 5,
  },
];

export const faqs = [
  {
    q: 'Bagaimana cara sistem Classik HR mencegah kecurangan Fake GPS dan Mock Location?',
    a: 'Aplikasi Classik HR dilengkapi modul Anti-Mock Detection tingkat kernel yang memvalidasi metadata sinyal GPS, cell tower ID terdekat, Wi-Fi BSSID sekitar, serta memeriksa integritas sistem operasi untuk memblokir aplikasi pihak ketiga seperti Fake GPS atau GPS Joystick.',
  },
  {
    q: 'Apakah verifikasi wajah biometrik bisa dibohongi dengan foto cetak atau video layar?',
    a: 'Tidak bisa. Sistem kami menerapkan 3D AI Liveness Detection yang menguji kedalaman optik, micro-expression, refleksi cahaya alami, dan sudut pandang real-time sebelum data wajah diterima.',
  },
  {
    q: 'Bagaimana bila sinyal internet karyawan sedang tidak stabil atau offline di lokasi kerja?',
    a: 'Aplikasi memiliki fitur Smart Offline Sync. Presensi selfie dan koordinat GPS tersimpan dengan enkripsi lokal bertanda waktu kriptografis (Cryptographic Timestamp). Begitu perangkat terhubung internet, data akan otomatis disinkronisasi ke server HRD.',
  },
  {
    q: 'Apakah Classik HR bisa diintegrasikan dengan sistem Payroll bank & mesin fingerprint lama?',
    a: 'Sangat bisa. Kami menyediakan Open RESTful API dan modul ekspor CSV/Excel otomatis yang kompatibel dengan bank transfer payroll (BCA, Mandiri, BNI, BRI) serta integrasi mesin biometric fingerprint eksisting.',
  },
  {
    q: 'Berapa lama proses implementasi dan pelatihan karyawan?',
    a: 'Implementasi standar hanya memakan waktu 1-3 hari kerja. Karyawan hanya perlu mengunduh aplikasi dari App Store atau Google Play, lalu login menggunakan email kantor yang telah didaftarkan.',
  },
];
