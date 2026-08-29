import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Sparkles, ChevronDown, Smartphone, 
  ShieldCheck, ArrowRight, Laptop, Building2
} from 'lucide-react';

interface NavbarProps {
  onOpenDemoRequest: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDemoRequest, onScrollToSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [platformDropdownOpen, setPlatformDropdownOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      const sections = ['hero', 'features', 'app-simulator', 'modules', 'announcements', 'pricing', 'faq', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'hero', label: 'Beranda' },
    { id: 'features', label: 'Keunggulan' },
    { id: 'app-simulator', label: 'Live Simulator', isPill: true },
    { id: 'modules', label: '10 Modul HRIS' },
    { id: 'announcements', label: 'Pengumuman' },
    { id: 'pricing', label: 'Estimasi Biaya' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Hubungi Kami' },
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onScrollToSection(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-xs border-b border-slate-200/80 py-3'
          : 'bg-white/80 backdrop-blur-sm py-4 border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <div 
            onClick={() => handleNavClick('hero')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/30 group-hover:scale-105 transition">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-slate-900 text-lg sm:text-xl tracking-tight">
                  Classik<span className="text-blue-600">HR</span>
                </span>
                <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-blue-100 text-blue-700 tracking-wider">
                  ENTERPRISE
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium leading-none">
                PT. Classik Creactive Indonesia
              </p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3 py-2 rounded-full text-xs font-semibold transition-all relative ${
                    link.isPill
                      ? 'bg-blue-50 text-blue-600 hover:bg-blue-100'
                      : isActive
                      ? 'text-blue-600 bg-blue-50/50'
                      : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                  }`}
                >
                  {link.isPill && <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-600 animate-ping mr-1.5" />}
                  <span>{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Platform Dropdown */}
            <div className="relative">
              <button
                id="platform-dropdown-btn"
                onClick={() => setPlatformDropdownOpen(!platformDropdownOpen)}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-full text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition"
              >
                <Smartphone className="w-3.5 h-3.5 text-slate-500" />
                <span>Ekosistem Aplikasi</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {platformDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase">Platform Terintegrasi</div>
                  <div className="space-y-1">
                    <button 
                      onClick={() => { setPlatformDropdownOpen(false); handleNavClick('app-simulator'); }}
                      className="w-full text-left p-2 rounded-xl hover:bg-blue-50 transition flex items-center space-x-3 group"
                    >
                      <div className="p-2 bg-blue-100 text-blue-600 rounded-lg group-hover:scale-105 transition">
                        <Smartphone className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900">Mobile App Karyawan</p>
                        <p className="text-[10px] text-slate-500">Android & iOS Selfie Attendance</p>
                      </div>
                    </button>

                    <button 
                      onClick={() => { setPlatformDropdownOpen(false); onOpenDemoRequest(); }}
                      className="w-full text-left p-2 rounded-xl hover:bg-emerald-50 transition flex items-center space-x-3 group"
                    >
                      <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg group-hover:scale-105 transition">
                        <Laptop className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900">Web Portal Admin HRD</p>
                        <p className="text-[10px] text-slate-500">Manajemen Shift & Rekap Payroll</p>
                      </div>
                    </button>

                    <button 
                      onClick={() => { setPlatformDropdownOpen(false); onOpenDemoRequest(); }}
                      className="w-full text-left p-2 rounded-xl hover:bg-purple-50 transition flex items-center space-x-3 group"
                    >
                      <div className="p-2 bg-purple-100 text-purple-600 rounded-lg group-hover:scale-105 transition">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900">Multi-Branch Geofencing</p>
                        <p className="text-[10px] text-slate-500">CoHive, Menara Tekno & 50+ Cabang</p>
                      </div>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Primary CTA */}
            <button
              id="cta-try-demo-nav-btn"
              onClick={() => handleNavClick('app-simulator')}
              className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white rounded-full text-xs font-bold shadow-md shadow-blue-500/25 transition group"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Coba Demo Interaktif</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center space-x-2 xl:hidden">
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition"
              aria-label="Buka Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className="text-left px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-2 space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleNavClick('app-simulator');
              }}
              className="w-full py-3 px-4 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-md flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Coba Simulator Absensi</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemoRequest();
              }}
              className="w-full py-2.5 px-4 bg-slate-100 text-slate-800 rounded-xl text-xs font-semibold flex items-center justify-center space-x-2"
            >
              <Building2 className="w-4 h-4 text-slate-500" />
              <span>Jadwalkan Demo Perusahaan</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
