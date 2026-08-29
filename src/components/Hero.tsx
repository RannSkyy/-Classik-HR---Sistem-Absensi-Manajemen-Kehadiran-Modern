import React from 'react';
import { 
  Sparkles, ArrowRight, ShieldCheck, MapPin, 
  CheckCircle2, Play, Download, Star, Eye
} from 'lucide-react';
import { MobileAppMockup } from './MobileAppMockup';
import { AppModuleItem, AnnouncementItem } from '../types';

interface HeroProps {
  onSelectModule: (mod: AppModuleItem) => void;
  onSelectAnnouncement: (ann: AnnouncementItem) => void;
  onTryInteractiveSimulator: () => void;
  onOpenConsultation: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onSelectModule,
  onSelectAnnouncement,
  onTryInteractiveSimulator,
  onOpenConsultation,
}) => {
  return (
    <section id="hero" className="relative pt-28 pb-20 overflow-hidden bg-gradient-to-b from-blue-50/60 via-white to-slate-50">
      
      {/* Background Decorative Blur Orbs */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-r from-blue-400/15 via-indigo-400/10 to-teal-400/15 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-pink-400/10 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Announcement Pill */}
        <div className="flex justify-center mb-6">
          <div 
            onClick={onTryInteractiveSimulator}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 shadow-xs cursor-pointer hover:bg-blue-100/80 transition group"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
            </span>
            <span className="text-xs font-bold text-blue-700">
              Live Preview Sistem Presensi v3.4:
            </span>
            <span className="text-xs text-slate-600 group-hover:text-blue-900 transition">
              Coba Simulasi Clock In & Biometrik Wajah
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-blue-600 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="text-center max-w-4xl mx-auto space-y-5">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            Sistem Absensi Selfie Biometrik & <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700">
              HRIS Cerdas Terintegrasi
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Eliminasi 100% kecurangan Fake GPS dan titip absen dengan teknologi AI 3D Liveness Detection, radius geofencing presisi CoHive Menara Tekno, serta 10 modul ESS otomatis.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap justify-center items-center gap-3.5 pt-2">
            <button
              id="hero-try-simulator-btn"
              onClick={onTryInteractiveSimulator}
              className="inline-flex items-center space-x-2.5 px-7 py-3.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold text-sm rounded-full shadow-lg shadow-blue-500/25 transition group"
            >
              <Sparkles className="w-4 h-4" />
              <span>Coba Demo Interaktif Langsung</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="hero-schedule-consultation-btn"
              onClick={onOpenConsultation}
              className="inline-flex items-center space-x-2 px-6 py-3.5 bg-white hover:bg-slate-50 active:scale-95 text-slate-800 font-semibold text-sm rounded-full border border-slate-200 shadow-sm transition"
            >
              <Play className="w-4 h-4 text-blue-600 fill-blue-600" />
              <span>Jadwalkan Presentasi HR</span>
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="pt-4 flex flex-wrap justify-center items-center gap-6 text-xs text-slate-500">
            <div className="flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span className="font-medium">Anti-Fake GPS Kernel Shield</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              <span className="font-medium">100% Sesuai Regulasi Depnaker RI</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <span className="font-bold text-slate-700">4.9/5 dari 200+ Perusahaan</span>
            </div>
          </div>
        </div>

        {/* 3 PHONES SHOWCASE (Exact replication of the user's uploaded reference image!) */}
        <div className="mt-14 relative">
          
          <div className="text-center mb-6">
            <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-200/80 text-slate-700 text-xs font-semibold">
              <Eye className="w-3.5 h-3.5 text-blue-600" />
              <span>3-Step Seamless Attendance Workflow</span>
            </span>
          </div>

          {/* Triple Device Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-center justify-center max-w-6xl mx-auto">
            
            {/* Phone 1: Dashboard Home */}
            <div className="flex flex-col items-center group">
              <div className="mb-3 text-center">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-full">
                  Langkah 1: Beranda Karyawan
                </span>
                <p className="text-xs text-slate-500 mt-1">Status Kehadiran & Menu 10 Layanan</p>
              </div>
              <div className="transform transition-all duration-300 group-hover:-translate-y-2">
                <MobileAppMockup
                  screenMode="home"
                  onSelectModule={onSelectModule}
                  onSelectAnnouncement={onSelectAnnouncement}
                  interactive={true}
                  className="scale-95 sm:scale-100 origin-top"
                />
              </div>
            </div>

            {/* Phone 2: Catat Kehadiran / Camera Viewfinder */}
            <div className="flex flex-col items-center group">
              <div className="mb-3 text-center">
                <span className="px-3 py-1 bg-purple-100 text-purple-800 text-xs font-bold rounded-full">
                  Langkah 2: Foto Selfie AI
                </span>
                <p className="text-xs text-slate-500 mt-1">Deteksi Liveness Wajah 3D Real-time</p>
              </div>
              <div className="transform transition-all duration-300 group-hover:-translate-y-2">
                <MobileAppMockup
                  screenMode="camera"
                  interactive={true}
                  className="scale-95 sm:scale-100 origin-top"
                  glowEffect={true}
                />
              </div>
            </div>

            {/* Phone 3: Catat Kehadiran / GPS Confirmation */}
            <div className="flex flex-col items-center group">
              <div className="mb-3 text-center">
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full">
                  Langkah 3: Konfirmasi Lokasi
                </span>
                <p className="text-xs text-slate-500 mt-1">Verifikasi Koordinat Geofence Kantor</p>
              </div>
              <div className="transform transition-all duration-300 group-hover:-translate-y-2">
                <MobileAppMockup
                  screenMode="confirm"
                  interactive={true}
                  className="scale-95 sm:scale-100 origin-top"
                />
              </div>
            </div>

          </div>

          {/* Callout beneath 3 phones */}
          <div className="mt-12 text-center">
            <button
              onClick={onTryInteractiveSimulator}
              className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition shadow-md"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Gunakan Simulator Interaktif di Bawah untuk Mencoba Kamera & Geolocation Anda</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
