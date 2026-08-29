import React from 'react';
import { ShieldCheck, MapPin, Sparkles, Zap, Layers, BarChart3, CheckCircle2, ArrowRight } from 'lucide-react';

export const OverlappingFeatures: React.FC<{ onExploreDemo: () => void }> = ({ onExploreDemo }) => {
  const cards = [
    {
      step: '01',
      tag: 'Biometrik Anti-Spoofing',
      title: 'Validasi Wajah 3D Liveness Detection dengan AI',
      desc: 'Mencegah titip absen dan manipulasi foto layar. Sistem membaca kontur biometrik mikro secara real-time dalam hitungan milidetik.',
      icon: Sparkles,
      gradient: 'from-blue-600 to-indigo-700',
      accentBg: 'bg-blue-50 text-blue-600',
      badge: '99.98% Akurasi',
      points: [
        'Deteksi kedalaman mata dan pencahayaan dinamis',
        'Blokir tangkapan layar, cetakan foto kertas, dan topeng 3D',
        'Registrasi wajah instan tanpa konfigurasi rumit',
      ],
      previewImg: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
      metric: '<0.8s Waktu Verifikasi',
    },
    {
      step: '02',
      tag: 'Geofencing Anti-Fake GPS',
      title: 'Perlindungan Lokasi Presisi Multi-Perimeter',
      desc: 'Memastikan karyawan benar-benar berada di lokasi kerja (CoHive Menara Tekno, SCBD, Gudang Logistik) sebelum tombol check-in aktif.',
      icon: MapPin,
      gradient: 'from-emerald-600 to-teal-700',
      accentBg: 'bg-emerald-50 text-emerald-600',
      badge: 'Zero Spoofing',
      points: [
        'Kernel Anti-Mock Location Shield menolak aplikasi Fake GPS',
        'Validasi silang Cell Tower ID dan Wi-Fi BSSID',
        'Pengaturan radius fleksibel mulai dari 10 meter hingga multi-cabang',
      ],
      previewImg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&auto=format&fit=crop&q=80',
      metric: 'Radius Akurasi ±3 Meter',
    },
    {
      step: '03',
      tag: '10 Layanan Terpadu',
      title: 'Employee Self-Service (ESS) Lengkap dalam Satu Aplikasi',
      desc: 'Mulai dari Absensi, Lembur, Klaim Reimburse nota scan, Fasilitas kantor, hingga Kasbon gajian instan tanpa birokrasi manual.',
      icon: Layers,
      gradient: 'from-amber-600 to-orange-700',
      accentBg: 'bg-amber-50 text-amber-600',
      badge: 'All-in-One HRIS',
      points: [
        'Pengajuan cuti, shift kerja, dan surat lembur online',
        'Klaim biaya otomatis dengan teknologi OCR baca nota',
        'Kasbon Earned Wage Access (EWA) cair 24/7 dalam 5 menit',
      ],
      previewImg: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&auto=format&fit=crop&q=80',
      metric: '10 Modul Terintegrasi',
    },
    {
      step: '04',
      tag: 'Otomatisasi Payroll',
      title: 'Rekapitulasi Kehadiran & Sinkronisasi Gaji 1-Klik',
      desc: 'Bebaskan tim HR dari rekonsiliasi manual berhari-hari. Data absensi, potongan telat, dan upah lembur langsung dikonversi jadi slip gaji.',
      icon: BarChart3,
      gradient: 'from-purple-600 to-pink-700',
      accentBg: 'bg-purple-50 text-purple-600',
      badge: 'Hemat 90% Waktu',
      points: [
        'Ekspor otomatis format bank transfer (BCA, Mandiri, BNI, BRI)',
        'Kepatuhan rumus lembur PP 35/2021 dan BPJS Ketenagakerjaan',
        'Dashboard analitik produktivitas dan keterlambatan real-time',
      ],
      previewImg: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80',
      metric: '100% Siap Audit',
    },
  ];

  return (
    <section id="features" className="py-24 bg-slate-100/70 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold mb-4">
            <ShieldCheck className="w-4 h-4" />
            <span>Fondasi Keunggulan Classik HR</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Standar Baru Pengelolaan Kehadiran & Finansial Karyawan Modern
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Kombinasi teknologi mutakhir biometrik AI, proteksi lokasi tingkat perangkat, dan fleksibilitas 10 modul esensial yang dirancang untuk skala perusahaan Indonesia.
          </p>
        </div>

        {/* Stacked Overlapping Cards Container */}
        <div className="space-y-8 relative">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div
                key={card.step}
                className="sticky top-24 rounded-3xl bg-white border border-slate-200/80 shadow-[0_20px_50px_rgba(0,0,0,0.08)] overflow-hidden transition-all duration-300"
                style={{
                  top: `${90 + index * 24}px`,
                  zIndex: index + 10,
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 items-center">
                  
                  {/* Left Column: Content */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex items-center space-x-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${card.accentBg}`}>
                        {card.tag}
                      </span>
                      <span className="text-xs font-bold text-slate-400 font-mono">
                        MODUL {card.step} / 04
                      </span>
                      <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold">
                        {card.badge}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                      {card.title}
                    </h3>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {card.desc}
                    </p>

                    <div className="space-y-2.5 pt-2">
                      {card.points.map((point, pIdx) => (
                        <div key={pIdx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 flex flex-wrap items-center gap-4">
                      <button
                        id={`explore-feature-btn-${card.step}`}
                        onClick={onExploreDemo}
                        className="inline-flex items-center space-x-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold rounded-full shadow-md shadow-blue-500/20 transition group"
                      >
                        <span>Uji di Simulator Langsung</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </button>

                      <div className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-700">
                        <Zap className="w-4 h-4 text-amber-500" />
                        <span>{card.metric}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Visual Frame */}
                  <div className="lg:col-span-5 relative">
                    <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200 group">
                      <img
                        src={card.previewImg}
                        alt={card.title}
                        className="w-full h-64 sm:h-72 object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-5 text-white">
                        <div className="flex items-center space-x-2">
                          <div className={`p-2 rounded-xl bg-white/20 backdrop-blur-md text-white`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-white uppercase tracking-wider">{card.tag}</p>
                            <p className="text-sm font-semibold text-white/90">PT. Classik Creactive HRIS</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
