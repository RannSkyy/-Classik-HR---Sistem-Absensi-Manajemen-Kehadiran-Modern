import React from 'react';
import { ShieldCheck, ArrowRight, Heart, MapPin, Mail, Phone, Globe, Smartphone } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
  onOpenDemo: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollToSection, onOpenDemo }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 font-['Plus_Jakarta_Sans',sans-serif] pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Office (Span 4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3 text-white">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/25">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="font-extrabold text-white text-xl tracking-tight">
                  Classik<span className="text-blue-500">HR</span>
                </span>
                <p className="text-[10px] text-slate-400">PT. Classik Creactive Indonesia</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Platform HRIS & absensi biometrik berbasis AI terpadu untuk perusahaan modern Indonesia. Menghubungkan presensi, lembur, kasbon gajian (EWA), dan payroll secara otomatis.
            </p>

            <div className="text-xs text-slate-400 space-y-2 pt-2">
              <p className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <span>CoHive Menara Tekno Lantai 19, Jl. H. Fachrudin No.19, Kebon Sirih, Tanah Abang, Jakarta Pusat</span>
              </p>
              <p className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                <span>info@classikhr.co.id</span>
              </p>
            </div>
          </div>

          {/* Col 2: Navigation Links (Span 2) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Navigasi Utama</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onScrollToSection('hero')} className="hover:text-white transition">
                  Beranda
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('features')} className="hover:text-white transition">
                  Keunggulan
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('app-simulator')} className="hover:text-white transition text-blue-400 font-semibold">
                  Live Simulator Presensi
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('modules')} className="hover:text-white transition">
                  10 Modul HRIS
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('announcements')} className="hover:text-white transition">
                  Berita & Pengumuman
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: 10 Modul Services (Span 3) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">10 Layanan Mobile</h4>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-xs text-slate-400">
              <span className="hover:text-white transition">1. Absensi Face AI</span>
              <span className="hover:text-white transition">6. Lembur SPL</span>
              <span className="hover:text-white transition">2. Shift & Cuti</span>
              <span className="hover:text-white transition">7. Reimburse OCR</span>
              <span className="hover:text-white transition">3. Talent Matrix</span>
              <span className="hover:text-white transition">8. Fasilitas Mobil</span>
              <span className="hover:text-white transition">4. Report Payroll</span>
              <span className="hover:text-white transition">9. Pinjaman Koperasi</span>
              <span className="hover:text-white transition">5. Spaces Booking</span>
              <span className="hover:text-white transition text-emerald-400 font-semibold">10. Kasbon EWA</span>
            </div>
          </div>

          {/* Col 4: App Download & Certifications (Span 3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Aplikasi Mobile Karyawan</h4>
            <p className="text-xs text-slate-400">
              Tersedia untuk seluruh smartphone iOS dan Android dengan optimasi baterai ultra hemat.
            </p>

            <div className="flex flex-col space-y-2">
              <button
                onClick={onOpenDemo}
                className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center space-x-2 transition"
              >
                <Smartphone className="w-4 h-4 text-blue-400" />
                <span>Unduh Google Play Store (APK)</span>
              </button>

              <button
                onClick={onOpenDemo}
                className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center space-x-2 transition"
              >
                <Smartphone className="w-4 h-4 text-slate-300" />
                <span>Unduh Apple App Store (iOS)</span>
              </button>
            </div>

            <div className="flex items-center space-x-2 text-[10px] text-slate-500 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Sertifikasi ISO/IEC 27001 & PSE Kominfo RI</span>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} PT. Classik Creactive Indonesia. Hak Cipta Dilindungi.</p>
          <div className="flex items-center space-x-6">
            <button onClick={() => alert('Syarat & Ketentuan Layanan Classik HR')} className="hover:text-slate-400 transition">
              Syarat & Ketentuan
            </button>
            <button onClick={() => alert('Kebijakan Privasi Data Biometrik Classik HR')} className="hover:text-slate-400 transition">
              Kebijakan Privasi
            </button>
            <button onClick={() => alert('SLA & Keamanan Cloud Classik HR')} className="hover:text-slate-400 transition">
              Keamanan Server
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
