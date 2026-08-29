import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, Bell, ChevronDown, ArrowRight, ArrowLeft, 
  Clock, Edit3, Briefcase, FileText, LayoutGrid, 
  RotateCw, Car, CreditCard, Wallet, Users,
  Home, CheckSquare, MessageSquare, BookOpen, 
  MapPin, Camera, RefreshCw, CheckCircle2,
  Sparkles, ShieldCheck
} from 'lucide-react';
import { initialEmployee, appModules, sampleAnnouncements } from '../data/mockData';
import { AppModuleItem, AnnouncementItem } from '../types';
import { playSuccessChime, playShutterSound } from '../utils/audio';
import confetti from 'canvas-confetti';

interface MobileAppMockupProps {
  screenMode?: 'home' | 'camera' | 'confirm' | 'interactive';
  onSelectModule?: (module: AppModuleItem) => void;
  onSelectAnnouncement?: (ann: AnnouncementItem) => void;
  interactive?: boolean;
  className?: string;
  glowEffect?: boolean;
}

export const MobileAppMockup: React.FC<MobileAppMockupProps> = ({
  screenMode = 'interactive',
  onSelectModule,
  onSelectAnnouncement,
  interactive = true,
  className = '',
  glowEffect = false,
}) => {
  // State for interactive phone simulation
  const [currentScreen, setCurrentScreen] = useState<'home' | 'camera' | 'confirm'>(
    screenMode === 'interactive' ? 'home' : screenMode
  );
  const [activeTab, setActiveTab] = useState<'beranda' | 'aktivitas' | 'tugas' | 'pelatihan' | 'profil'>('beranda');
  const [currentTimeStr, setCurrentTimeStr] = useState('08:28:23 WIB');
  const [clockInRecorded, setClockInRecorded] = useState('07:58:55');
  const [clockOutRecorded, setClockOutRecorded] = useState('--:--:--');
  const [clockMode, setClockMode] = useState<'in' | 'out'>('in');
  const [capturedImage, setCapturedImage] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80');
  const [isUsingWebcam, setIsUsingWebcam] = useState(false);
  const [companyDropdownOpen, setCompanyDropdownOpen] = useState(false);
  const [currentCompany, setCurrentCompany] = useState('PT. Classik Creactive');
  const [selectedLocation, setSelectedLocation] = useState(initialEmployee.locationAddress);
  const [isUpdatingLocation, setIsUpdatingLocation] = useState(false);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Sync mode if passed explicitly as static screen
  useEffect(() => {
    if (screenMode !== 'interactive') {
      setCurrentScreen(screenMode);
    }
  }, [screenMode]);

  // Live real-time clock ticker
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      const secs = String(now.getSeconds()).padStart(2, '0');
      setCurrentTimeStr(`${hours}:${mins}:${secs} WIB`);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Web camera handling
  const startCamera = async () => {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 480 }, height: { ideal: 640 } },
          audio: false,
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setIsUsingWebcam(true);
      }
    } catch {
      // Fallback to portrait photo
      setIsUsingWebcam(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsUsingWebcam(false);
  };

  useEffect(() => {
    if (currentScreen === 'camera' && interactive) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => {
      stopCamera();
    };
  }, [currentScreen, interactive]);

  const handleClockInClick = () => {
    setClockMode('in');
    setCurrentScreen('camera');
  };

  const handleClockOutClick = () => {
    setClockMode('out');
    setCurrentScreen('camera');
  };

  const handleCapturePhoto = () => {
    playShutterSound();
    if (isUsingWebcam && videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth || 480;
      canvas.height = videoRef.current.videoHeight || 640;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        setCapturedImage(dataUrl);
      }
    } else {
      // Rotate between stylish sample portraits
      setCapturedImage('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80');
    }
    stopCamera();
    setCurrentScreen('confirm');
  };

  const handleFinalizeAttendance = () => {
    playSuccessChime();
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#2563EB', '#10B981', '#F59E0B', '#EC4899', '#6366F1'],
    });

    const now = new Date();
    const formatted = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

    if (clockMode === 'in') {
      setClockInRecorded(formatted);
      setSuccessToast(`Berhasil Absen Masuk pada ${formatted}!`);
    } else {
      setClockOutRecorded(formatted);
      setSuccessToast(`Berhasil Absen Pulang pada ${formatted}!`);
    }

    setTimeout(() => {
      setCurrentScreen('home');
      setTimeout(() => setSuccessToast(null), 4000);
    }, 1200);
  };

  const refreshLocation = () => {
    setIsUpdatingLocation(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setSelectedLocation(`GPS Lat: ${pos.coords.latitude.toFixed(4)}, Long: ${pos.coords.longitude.toFixed(4)} (Akurasi: ±${Math.round(pos.coords.accuracy)}m)`);
          setIsUpdatingLocation(false);
        },
        () => {
          setSelectedLocation('CoHive Menara Tekno, Jl. H. Fachrudin No.19, Kebon Sirih, Jakarta Pusat (Terverifikasi Geofence)');
          setIsUpdatingLocation(false);
        },
        { timeout: 5000 }
      );
    } else {
      setTimeout(() => {
        setSelectedLocation('CoHive Menara Tekno, Jl. H. Fachrudin No.19, Kebon Sirih, Jakarta Pusat (Terverifikasi Geofence)');
        setIsUpdatingLocation(false);
      }, 500);
    }
  };

  // Icon mapping helper for 10 services
  const renderModuleIcon = (iconName: string) => {
    switch (iconName) {
      case 'Clock': return <Clock className="w-5 h-5 text-amber-500" />;
      case 'Edit3': return <Edit3 className="w-5 h-5 text-emerald-500" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5 text-pink-500" />;
      case 'FileText': return <FileText className="w-5 h-5 text-blue-500" />;
      case 'LayoutGrid': return <LayoutGrid className="w-5 h-5 text-amber-600" />;
      case 'Clock8': return <RotateCw className="w-5 h-5 text-teal-600" />;
      case 'Users': return <Users className="w-5 h-5 text-rose-500" />;
      case 'Car': return <Car className="w-5 h-5 text-sky-500" />;
      case 'CreditCard': return <CreditCard className="w-5 h-5 text-amber-600" />;
      case 'Wallet': return <Wallet className="w-5 h-5 text-emerald-600" />;
      default: return <Clock className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <div className={`relative mx-auto select-none ${className}`}>
      {/* Outer Phone Bezel */}
      <div className={`relative w-[340px] sm:w-[360px] h-[720px] sm:h-[750px] bg-neutral-900 rounded-[50px] p-[10px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.35)] border-[4px] border-neutral-800 transition-transform duration-300 ${glowEffect ? 'ring-8 ring-blue-500/20 shadow-2xl shadow-blue-500/20' : ''}`}>
        
        {/* Dynamic Island Notch */}
        <div className="absolute top-[18px] left-1/2 -translate-x-1/2 w-[110px] h-[28px] bg-black rounded-full z-50 flex items-center justify-between px-3">
          <div className="w-2.5 h-2.5 rounded-full bg-neutral-900 border border-neutral-800" />
          <div className="flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <div className="w-2.5 h-2.5 rounded-full bg-blue-900/60" />
          </div>
        </div>

        {/* Screen Bezel Inside Frame */}
        <div className="relative w-full h-full bg-white rounded-[40px] overflow-hidden flex flex-col font-['Plus_Jakarta_Sans',sans-serif] text-slate-800">
          
          {/* Status Bar */}
          <div className="pt-2 px-6 pb-1 flex justify-between items-center text-xs font-semibold text-slate-800 z-40">
            <span>12:22</span>
            <div className="flex items-center space-x-1.5 text-slate-800 text-[10px]">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L12 22l7.03-4.39C20.26 16.07 21 14.12 21 12c0-4.97-4.03-9-9-9z" />
              </svg>
              <div className="flex items-center space-x-0.5">
                <div className="w-1 h-2 bg-slate-800 rounded-[1px]" />
                <div className="w-1 h-2.5 bg-slate-800 rounded-[1px]" />
                <div className="w-1 h-3 bg-slate-800 rounded-[1px]" />
                <div className="w-1 h-3.5 bg-slate-800 rounded-[1px]" />
              </div>
              <div className="w-5 h-2.5 border border-slate-800 rounded-[3px] p-[1px] flex items-center">
                <div className="w-3.5 h-full bg-slate-800 rounded-[1px]" />
              </div>
            </div>
          </div>

          {/* SCREEN 1: BERANDA / HOME DASHBOARD */}
          {currentScreen === 'home' && (
            <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar pb-16">
              {/* App Top Bar */}
              <div className="px-4 py-2 flex items-center justify-between">
                <div className="relative">
                  <button
                    id="company-switch-btn"
                    onClick={() => interactive && setCompanyDropdownOpen(!companyDropdownOpen)}
                    className="flex items-center space-x-1 text-sm font-bold text-blue-600 hover:text-blue-700 transition"
                  >
                    <span>{currentCompany}</span>
                    <ChevronDown className="w-4 h-4 text-blue-600" />
                  </button>

                  {companyDropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-xl shadow-xl border border-slate-100 p-1.5 z-50 text-xs">
                      <div className="px-2 py-1 text-[10px] font-semibold text-slate-400 uppercase">Pilih Entitas</div>
                      {['PT. Classik Creactive', 'Classik Creative Studio Bali', 'Classik Tech Hub Jakarta'].map((comp) => (
                        <button
                          key={comp}
                          onClick={() => {
                            setCurrentCompany(comp);
                            setCompanyDropdownOpen(false);
                          }}
                          className={`w-full text-left px-2 py-1.5 rounded-lg transition flex items-center justify-between ${
                            currentCompany === comp ? 'bg-blue-50 text-blue-600 font-medium' : 'hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <span>{comp}</span>
                          {currentCompany === comp && <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center space-x-3 text-blue-600">
                  <button 
                    id="app-search-btn"
                    aria-label="Search" 
                    className="p-1 hover:bg-blue-50 rounded-full transition"
                  >
                    <Search className="w-4 h-4 text-blue-600" />
                  </button>
                  <button 
                    id="app-bell-btn"
                    aria-label="Notifications" 
                    className="relative p-1 hover:bg-blue-50 rounded-full transition"
                  >
                    <Bell className="w-4 h-4 text-blue-600" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-blue-600 rounded-full border border-white" />
                  </button>
                </div>
              </div>

              {/* Employee Info Header */}
              <div className="px-4 py-2 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={initialEmployee.avatarUrl}
                    alt={initialEmployee.name}
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-blue-100 shadow-sm"
                  />
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm leading-tight">{initialEmployee.name}</h3>
                    <p className="text-xs text-slate-500">{initialEmployee.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-medium text-slate-700">Rabu, 27 Sep 2023</p>
                  <p className="text-[10px] text-slate-500 font-mono tracking-tight">{currentTimeStr}</p>
                </div>
              </div>

              {/* Attendance Card with Clock In / Clock Out */}
              <div className="mx-4 mt-2 p-3.5 bg-white rounded-2xl border border-slate-200/80 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)]">
                <div className="flex justify-between items-center text-xs font-semibold text-slate-600 pb-1.5 border-b border-slate-100">
                  <span>Absen Masuk</span>
                  <span>Absen Keluar</span>
                </div>
                <div className="flex justify-between items-center font-mono text-base font-bold text-slate-900 py-1.5">
                  <span className="text-blue-600">{clockInRecorded}</span>
                  <span className="text-slate-400">{clockOutRecorded}</span>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-2">
                  <button
                    id="mock-clockin-btn"
                    onClick={handleClockInClick}
                    className="flex items-center justify-center space-x-1.5 py-2 px-3 bg-blue-600 hover:bg-blue-700 active:scale-98 text-white rounded-full font-medium text-xs shadow-md shadow-blue-500/25 transition"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                    <span>Clock In</span>
                  </button>

                  <button
                    id="mock-clockout-btn"
                    onClick={handleClockOutClick}
                    className="flex items-center justify-center space-x-1.5 py-2 px-3 bg-blue-600 hover:bg-blue-700 active:scale-98 text-white rounded-full font-medium text-xs shadow-md shadow-blue-500/25 transition"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                    <span>Clock Out</span>
                  </button>
                </div>
              </div>

              {/* Success Feedback Toast */}
              {successToast && (
                <div className="mx-4 mt-2 p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center space-x-2 animate-bounce">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="font-medium">{successToast}</span>
                </div>
              )}

              {/* 10 Services Grid (Exact 2x5 arrangement) */}
              <div className="px-4 mt-4">
                <div className="grid grid-cols-5 gap-y-3 gap-x-1 text-center">
                  {appModules.map((mod) => (
                    <button
                      key={mod.id}
                      id={`app-mod-${mod.id}`}
                      onClick={() => onSelectModule && onSelectModule(mod)}
                      className="flex flex-col items-center group cursor-pointer"
                    >
                      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-xs transition-transform group-hover:scale-110 group-active:scale-95 ${mod.bgColor}`}>
                        {renderModuleIcon(mod.iconName)}
                      </div>
                      <span className="text-[10px] font-medium text-slate-700 mt-1 leading-tight line-clamp-2 px-0.5">
                        {mod.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Pengumuman / Announcement Section */}
              <div className="px-4 mt-5">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-bold text-slate-900">Pengumuman</h4>
                  <button 
                    id="see-all-announcements-btn"
                    onClick={() => onSelectAnnouncement && onSelectAnnouncement(sampleAnnouncements[0])}
                    className="text-xs font-semibold text-pink-600 hover:text-pink-700"
                  >
                    Lihat Semua
                  </button>
                </div>

                {/* Announcement Card with Panjat Pinang HUT RI Image */}
                <div 
                  onClick={() => onSelectAnnouncement && onSelectAnnouncement(sampleAnnouncements[0])}
                  className="relative rounded-2xl overflow-hidden shadow-sm border border-slate-100 cursor-pointer group"
                >
                  <img
                    src={sampleAnnouncements[0].imageUrl}
                    alt={sampleAnnouncements[0].title}
                    className="w-full h-32 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-3">
                    <span className="inline-block self-start px-2 py-0.5 bg-pink-500 text-white text-[9px] font-bold rounded-full mb-1">
                      {sampleAnnouncements[0].category}
                    </span>
                    <p className="text-white text-xs font-semibold line-clamp-1">
                      {sampleAnnouncements[0].title}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 2: CAMERA VIEW / LIVE SELFIE ATTENDANCE ("Catat Kehadiran") */}
          {currentScreen === 'camera' && (
            <div className="relative flex-1 flex flex-col bg-black text-white">
              {/* Header */}
              <div className="pt-2 px-4 pb-2 flex items-center space-x-3 z-30 bg-black/40 backdrop-blur-xs">
                <button
                  id="camera-back-btn"
                  onClick={() => setCurrentScreen('home')}
                  className="p-1 text-white hover:bg-white/20 rounded-full transition"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h3 className="font-bold text-base text-white">Catat Kehadiran</h3>
              </div>

              {/* Viewfinder Area */}
              <div className="relative flex-1 flex items-center justify-center overflow-hidden">
                {isUsingWebcam ? (
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80"
                    alt="Facial Preview"
                    className="w-full h-full object-cover"
                  />
                )}

                {/* AI Facial Guide Oval Box Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none p-6">
                  <div className="w-52 h-64 border-2 border-dashed border-white/70 rounded-[60px] relative flex items-center justify-center">
                    <div className="absolute top-2 right-2 flex items-center space-x-1 bg-emerald-500/80 px-2 py-0.5 rounded-full text-[10px] font-medium text-white backdrop-blur-xs">
                      <Sparkles className="w-2.5 h-2.5" />
                      <span>Face AI Ready</span>
                    </div>
                  </div>
                  <p className="mt-4 text-xs text-white/90 font-medium bg-black/50 px-3 py-1 rounded-full backdrop-blur-xs">
                    Posisikan wajah Anda di dalam lingkaran
                  </p>
                </div>
              </div>

              {/* Shutter Button Bottom Bar */}
              <div className="py-6 flex justify-center items-center bg-black/60 backdrop-blur-xs z-30">
                <button
                  id="camera-shutter-btn"
                  onClick={handleCapturePhoto}
                  className="w-16 h-16 rounded-full border-4 border-white flex items-center justify-center hover:scale-105 active:scale-95 transition shadow-lg"
                  aria-label="Ambil Foto Kehadiran"
                >
                  <div className="w-12 h-12 rounded-full bg-white" />
                </button>
              </div>
            </div>
          )}

          {/* SCREEN 3: ATTENDANCE CONFIRMATION ("Catat Kehadiran") */}
          {currentScreen === 'confirm' && (
            <div className="flex-1 flex flex-col bg-white overflow-y-auto no-scrollbar pb-6">
              {/* Header */}
              <div className="pt-2 px-4 pb-2 flex items-center space-x-3 border-b border-slate-100">
                <button
                  id="confirm-back-btn"
                  onClick={() => setCurrentScreen('camera')}
                  className="p-1 text-slate-800 hover:bg-slate-100 rounded-full transition"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h3 className="font-bold text-base text-slate-900">Catat Kehadiran</h3>
              </div>

              {/* Employee ID & Name */}
              <div className="text-center pt-4 pb-2">
                <h3 className="font-bold text-base text-slate-900">{initialEmployee.fullName}</h3>
                <p className="text-xs text-slate-500 font-mono tracking-wider">{initialEmployee.employeeId}</p>
              </div>

              {/* Captured Photo Frame */}
              <div className="flex justify-center my-2">
                <div className="relative w-36 h-44 rounded-2xl overflow-hidden shadow-md border-2 border-white ring-1 ring-slate-200">
                  <img
                    src={capturedImage}
                    alt="Selfie Terverifikasi"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-1 right-1 bg-emerald-500 text-white p-1 rounded-full shadow">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>

              {/* Jam Masuk / Jam Keluar */}
              <div className="text-center my-2">
                <p className="text-xs text-slate-500 font-medium">
                  {clockMode === 'in' ? 'Jam Masuk' : 'Jam Keluar'}
                </p>
                <p className="font-mono text-xl font-extrabold text-slate-900 mt-0.5">
                  {clockInRecorded}
                </p>
              </div>

              {/* Location Card */}
              <div className="mx-4 mt-2 p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-start space-x-2.5">
                <div className="p-1.5 bg-slate-200 text-slate-700 rounded-lg shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="flex-1 text-[11px] leading-relaxed text-slate-700">
                  <p className="line-clamp-2">{selectedLocation}</p>
                </div>
              </div>

              {/* Perbaharui Lokasi Text */}
              <div className="text-center mt-2">
                <p className="text-[11px] text-slate-500">
                  Lokasi tidak tepat?{' '}
                  <button
                    id="update-location-btn"
                    onClick={refreshLocation}
                    disabled={isUpdatingLocation}
                    className="text-blue-600 font-semibold hover:underline inline-flex items-center space-x-1"
                  >
                    <span>Perbaharui lokasi.</span>
                    {isUpdatingLocation && <RefreshCw className="w-3 h-3 animate-spin inline" />}
                  </button>
                </p>
              </div>

              {/* Final Submit Button: "Catat Jam Masuk" */}
              <div className="mx-4 mt-auto pt-4">
                <button
                  id="final-submit-attendance-btn"
                  onClick={handleFinalizeAttendance}
                  className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 active:scale-98 text-white rounded-full font-bold text-xs shadow-lg shadow-blue-500/30 flex items-center justify-center space-x-2 transition"
                >
                  <ArrowRight className="w-4 h-4" />
                  <span>{clockMode === 'in' ? 'Catat Jam Masuk' : 'Catat Jam Keluar'}</span>
                </button>
              </div>
            </div>
          )}

          {/* BOTTOM NAVIGATION BAR (Exact replica from reference) */}
          {currentScreen === 'home' && (
            <div className="absolute bottom-0 left-0 right-0 h-14 bg-white border-t border-slate-200/80 px-2 flex justify-around items-center z-40">
              <button
                onClick={() => setActiveTab('beranda')}
                className={`flex flex-col items-center py-1 px-2 transition ${
                  activeTab === 'beranda' ? 'text-blue-600 font-semibold' : 'text-slate-400'
                }`}
              >
                <Home className="w-4 h-4" />
                <span className="text-[9px] mt-0.5">Beranda</span>
              </button>

              <button
                onClick={() => setActiveTab('aktivitas')}
                className={`flex flex-col items-center py-1 px-2 transition ${
                  activeTab === 'aktivitas' ? 'text-blue-600 font-semibold' : 'text-slate-400'
                }`}
              >
                <CheckSquare className="w-4 h-4" />
                <span className="text-[9px] mt-0.5">Aktivitas</span>
              </button>

              <button
                onClick={() => setActiveTab('tugas')}
                className={`flex flex-col items-center py-1 px-2 transition ${
                  activeTab === 'tugas' ? 'text-blue-600 font-semibold' : 'text-slate-400'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span className="text-[9px] mt-0.5">Tugas</span>
              </button>

              <button
                onClick={() => setActiveTab('pelatihan')}
                className={`flex flex-col items-center py-1 px-2 transition ${
                  activeTab === 'pelatihan' ? 'text-blue-600 font-semibold' : 'text-slate-400'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span className="text-[9px] mt-0.5">Pelatihan</span>
              </button>

              <button
                onClick={() => setActiveTab('profil')}
                className={`flex flex-col items-center py-1 px-2 transition ${
                  activeTab === 'profil' ? 'text-blue-600 font-semibold' : 'text-slate-400'
                }`}
              >
                <img
                  src={initialEmployee.avatarUrl}
                  alt="Profil"
                  className={`w-4 h-4 rounded-full object-cover ${
                    activeTab === 'profil' ? 'ring-2 ring-blue-600' : ''
                  }`}
                />
                <span className="text-[9px] mt-0.5">Profil</span>
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
