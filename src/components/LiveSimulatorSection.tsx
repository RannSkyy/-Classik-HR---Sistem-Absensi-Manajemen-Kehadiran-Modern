import React, { useState } from 'react';
import { 
  Sparkles, Camera, MapPin, CheckCircle2, 
  RotateCcw, History, Clock, ArrowRight, ShieldCheck
} from 'lucide-react';
import { MobileAppMockup } from './MobileAppMockup';
import { initialAttendanceRecords, appModules } from '../data/mockData';
import { AppModuleItem, AnnouncementItem, AttendanceRecord } from '../types';

interface LiveSimulatorSectionProps {
  onSelectModule: (mod: AppModuleItem) => void;
  onSelectAnnouncement: (ann: AnnouncementItem) => void;
}

export const LiveSimulatorSection: React.FC<LiveSimulatorSectionProps> = ({
  onSelectModule,
  onSelectAnnouncement,
}) => {
  const [records, setRecords] = useState<AttendanceRecord[]>(initialAttendanceRecords);
  const [activeTab, setActiveTab] = useState<'simulator' | 'history' | 'audit'>('simulator');

  return (
    <section id="app-simulator" className="py-24 bg-gradient-to-b from-slate-50 via-white to-slate-100 relative">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold mb-4">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>Interactive Simulator Studio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Uji Langsung Pengalaman Presensi Karyawan
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Klik tombol <strong>Clock In</strong> pada layar ponsel di bawah. Anda dapat mengaktifkan kamera perangkat Anda secara langsung atau menggunakan mode potret otomatis.
          </p>
        </div>

        {/* Studio Grid: Left Interactive Phone | Right Simulation Controls & Live Audit Logs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Interactive Mobile Mockup */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative">
              {/* Background ambient ring */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/20 via-purple-500/20 to-emerald-500/20 rounded-[60px] blur-xl" />
              
              <MobileAppMockup
                screenMode="interactive"
                onSelectModule={onSelectModule}
                onSelectAnnouncement={onSelectAnnouncement}
                interactive={true}
                className="relative z-10"
                glowEffect={true}
              />
            </div>
            <p className="text-xs text-slate-400 mt-4 text-center">
              💡 Tip: Klik <span className="font-semibold text-blue-600">Clock In</span> di dalam ponsel untuk memulai alur kamera biometrik.
            </p>
          </div>

          {/* Right Column: Interactive Audit Logs & Testing Tools */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Tabs */}
            <div className="p-1.5 bg-slate-200/80 rounded-2xl flex space-x-1">
              <button
                onClick={() => setActiveTab('simulator')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 ${
                  activeTab === 'simulator'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>Petunjuk Simulasi</span>
              </button>

              <button
                onClick={() => setActiveTab('history')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 ${
                  activeTab === 'history'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <History className="w-4 h-4" />
                <span>Live Audit Log ({records.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('audit')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 ${
                  activeTab === 'audit'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Status Keamanan AI</span>
              </button>
            </div>

            {/* Tab 1: Simulator Guidance */}
            {activeTab === 'simulator' && (
              <div className="p-6 bg-white rounded-3xl border border-slate-200/80 shadow-md space-y-5">
                <h3 className="text-lg font-bold text-slate-900">Alur Presensi Biometrik & Geofence</h3>

                <div className="space-y-4 text-xs sm:text-sm text-slate-600">
                  <div className="flex items-start space-x-3 p-3 bg-blue-50/70 rounded-2xl border border-blue-100">
                    <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">1</div>
                    <div>
                      <p className="font-bold text-slate-900">Klik Tombol Clock In</p>
                      <p className="text-xs text-slate-600 mt-0.5">Sistem secara instan menginisialisasi kamera depan dan mengunci timestamp lokal.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-3 bg-purple-50/70 rounded-2xl border border-purple-100">
                    <div className="w-6 h-6 rounded-full bg-purple-600 text-white font-bold text-xs flex items-center justify-center shrink-0">2</div>
                    <div>
                      <p className="font-bold text-slate-900">Deteksi Wajah Real-time (Liveness AI)</p>
                      <p className="text-xs text-slate-600 mt-0.5">Arahkan wajah ke dalam lingkaran panduan, lalu tekan tombol shutter putih untuk memotret.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-3 bg-emerald-50/70 rounded-2xl border border-emerald-100">
                    <div className="w-6 h-6 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shrink-0">3</div>
                    <div>
                      <p className="font-bold text-slate-900">Validasi Lokasi & Catat Jam Masuk</p>
                      <p className="text-xs text-slate-600 mt-0.5">Alamat CoHive Menara Tekno diverifikasi dengan perimeter geofencing. Tekan 'Catat Jam Masuk' untuk mengonfirmasi.</p>
                    </div>
                  </div>
                </div>

                {/* Module Quick Jump Grid */}
                <div className="pt-2">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Coba Akses Modul Lainnya:
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {appModules.slice(0, 6).map((m) => (
                      <button
                        key={m.id}
                        onClick={() => onSelectModule(m)}
                        className="text-left p-2.5 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50 transition text-xs font-semibold text-slate-700 flex items-center justify-between"
                      >
                        <span className="truncate">{m.name}</span>
                        <ArrowRight className="w-3 h-3 text-slate-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Live Audit Log Table */}
            {activeTab === 'history' && (
              <div className="p-6 bg-white rounded-3xl border border-slate-200/80 shadow-md space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900">Riwayat Presensi Real-time</h3>
                  <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-[11px] font-bold rounded-full flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    <span>Live Synchronized</span>
                  </span>
                </div>

                <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                  {records.map((r) => (
                    <div
                      key={r.id}
                      className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center space-x-3.5 hover:bg-slate-100/80 transition"
                    >
                      <img
                        src={r.photoUrl}
                        alt={r.employeeName}
                        className="w-12 h-12 rounded-xl object-cover ring-1 ring-slate-200"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <h4 className="font-bold text-sm text-slate-900 truncate">{r.employeeName}</h4>
                          <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-700 text-[10px] font-bold uppercase">
                            Clock {r.type}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 font-mono mt-0.5">{r.timestamp}</p>
                        <p className="text-[11px] text-slate-600 flex items-center space-x-1 mt-1 truncate">
                          <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                          <span className="truncate">{r.location}</span>
                        </p>
                      </div>
                      <div className="p-1.5 bg-emerald-100 text-emerald-700 rounded-lg shrink-0" title="Verifikasi Biometrik Sukses">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 3: Security & Anti-Fraud Metrics */}
            {activeTab === 'audit' && (
              <div className="p-6 bg-white rounded-3xl border border-slate-200/80 shadow-md space-y-4">
                <h3 className="text-lg font-bold text-slate-900">Proteksi Keamanan Multi-Lapisan</h3>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                    <p className="text-xs font-bold text-slate-500 uppercase">Deteksi Fake GPS</p>
                    <p className="text-xl font-extrabold text-emerald-600 mt-1">100% Aktif</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">Kernel Mock Check</p>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                    <p className="text-xs font-bold text-slate-500 uppercase">3D Liveness AI</p>
                    <p className="text-xl font-extrabold text-blue-600 mt-1">99.98%</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">Anti-Photo Spoof</p>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                    <p className="text-xs font-bold text-slate-500 uppercase">Enkripsi Data</p>
                    <p className="text-xl font-extrabold text-purple-600 mt-1">AES-256</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">End-to-End Encrypted</p>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                    <p className="text-xs font-bold text-slate-500 uppercase">Kepatuhan Server</p>
                    <p className="text-xl font-extrabold text-amber-600 mt-1">ISO 27001</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">Data Center Indonesia</p>
                  </div>
                </div>

                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-900 flex items-start space-x-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Privasi Biometrik Terjamin</p>
                    <p className="mt-0.5 text-emerald-800">
                      Foto wajah dienkripsi dan diubah menjadi vektor representasi matematis satu arah (hash biometrik), tanpa menyimpan foto mentah tanpa izin.
                    </p>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
