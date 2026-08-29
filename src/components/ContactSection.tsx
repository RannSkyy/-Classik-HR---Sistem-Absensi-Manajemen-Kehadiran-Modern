import React, { useState } from 'react';
import { 
  Send, CheckCircle2, Building2, Mail, Phone, 
  MapPin, Sparkles, MessageCircle, Clock, ShieldCheck
} from 'lucide-react';
import { ContactFormData } from '../types';
import confetti from 'canvas-confetti';
import { playSuccessChime } from '../utils/audio';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    company: '',
    phone: '',
    employeeCount: '25-100',
    moduleInterest: ['Absensi Biometrik & Geofence', 'Kasbon EWA'],
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const availableModules = [
    'Absensi Biometrik & Geofence',
    'Manajemen Shift & Cuti',
    'Kasbon EWA (Earned Wage Access)',
    'Reimbursement OCR Nota',
    'Lembur & SPL PP 35/2021',
    'Spaces & Peminjaman Mobil Aset',
    'Talent & KPI Performance',
  ];

  const handleCheckboxToggle = (mod: string) => {
    setFormData((prev) => {
      const exists = prev.moduleInterest.includes(mod);
      return {
        ...prev,
        moduleInterest: exists
          ? prev.moduleInterest.filter((m) => m !== mod)
          : [...prev.moduleInterest, mod],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Basic Validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.company.trim()) {
      setErrorMessage('Mohon lengkapi seluruh bidang formulir yang bertanda wajib.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      playSuccessChime();
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#2563EB', '#10B981', '#F59E0B'],
      });
    }, 900);
  };

  const openWhatsApp = () => {
    const text = encodeURIComponent(
      `Halo PT. Classik Creactive, saya ${formData.name || 'Calon Klien'} dari ${formData.company || 'Perusahaan'}. Saya tertarik untuk demo sistem HRIS & Absensi Biometrik Classik HR.`
    );
    window.open(`https://wa.me/6281298765432?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold mb-4">
            <Mail className="w-4 h-4 text-blue-600" />
            <span>Mulai Uji Coba & Konsultasi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Diskusikan Kebutuhan HR Perusahaan Anda
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Jadwalkan demonstrasi online bersama tim solusi kami atau hubungi kami langsung via WhatsApp untuk respon instan dalam 10 menit.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Corporate Information & Perks */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 bg-slate-900 text-white rounded-3xl space-y-6 relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 blur-3xl pointer-events-none rounded-full" />

              <h3 className="text-2xl font-bold">PT. Classik Creactive Indonesia</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Penyedia teknologi HRIS terdepan yang dipercaya ratusan korporasi di Indonesia untuk akurasi kehadiran dan kesejahteraan finansial staf.
              </p>

              <div className="space-y-4 text-xs sm:text-sm text-slate-300 pt-2">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <span>CoHive Menara Tekno Lantai 19, Jl. H. Fachrudin No.19, Kebon Sirih, Tanah Abang, Jakarta Pusat 10250</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-blue-400 shrink-0" />
                  <span>partnership@classikhr.co.id</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-blue-400 shrink-0" />
                  <span>+62 (021) 5088-7799 / +62 812-9876-5432</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-blue-400 shrink-0" />
                  <span>Senin - Jumat, 08:30 - 18:00 WIB</span>
                </div>
              </div>

              {/* WhatsApp Fast Track Button */}
              <div className="pt-4">
                <button
                  id="contact-whatsapp-btn"
                  onClick={openWhatsApp}
                  className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-xs rounded-2xl shadow-lg transition flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Hubungi via WhatsApp Resmi</span>
                </button>
              </div>
            </div>

            {/* Benefit Badges */}
            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-200/80 space-y-3 text-xs text-slate-700">
              <div className="flex items-center space-x-2.5 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Uji Coba Gratis 14 Hari Tanpa Kartu Kredit</span>
              </div>
              <div className="flex items-center space-x-2.5 font-semibold">
                <ShieldCheck className="w-4 h-4 text-blue-500" />
                <span>NDA & Jaminan Kerahasiaan Data Karyawan</span>
              </div>
              <div className="flex items-center space-x-2.5 font-semibold">
                <Sparkles className="w-4 h-4 text-purple-500" />
                <span>Onboarding & Pendampingan Setup Gratis</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 bg-white rounded-3xl border border-slate-200/90 shadow-xl">
              {isSubmitted ? (
                <div className="text-center py-10 space-y-4 animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Terima Kasih, {formData.name}!</h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Permintaan konsultasi untuk <span className="font-semibold text-slate-900">{formData.company}</span> telah kami terima. Konsultan HR kami akan menghubungi Anda melalui email dan WhatsApp dalam 1-2 jam kerja.
                  </p>

                  <div className="pt-6 flex justify-center space-x-3">
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          company: '',
                          phone: '',
                          employeeCount: '25-100',
                          moduleInterest: ['Absensi Biometrik & Geofence'],
                          message: '',
                        });
                      }}
                      className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-full text-xs font-bold transition"
                    >
                      Kirim Formulir Lain
                    </button>
                    <button
                      onClick={openWhatsApp}
                      className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-xs font-bold transition flex items-center space-x-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Chat WhatsApp Langsung</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Nama Lengkap <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Contoh: Carlene Lim"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                      />
                    </div>

                    {/* Corporate Email */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Email Perusahaan <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="carlene@classik.co.id"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Company Name */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Nama Perusahaan <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="PT. Classik Creactive"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                      />
                    </div>

                    {/* WhatsApp Phone */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Nomor Telepon / WhatsApp <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="0812-XXXX-XXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                      />
                    </div>
                  </div>

                  {/* Employee Count */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Jumlah Karyawan
                    </label>
                    <select
                      value={formData.employeeCount}
                      onChange={(e) => setFormData({ ...formData, employeeCount: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                    >
                      <option value="1-25">1 - 25 Karyawan (Starter)</option>
                      <option value="25-100">25 - 100 Karyawan (Medium)</option>
                      <option value="100-500">100 - 500 Karyawan (Enterprise)</option>
                      <option value="500+">&gt; 500 Karyawan (Large Corporate)</option>
                    </select>
                  </div>

                  {/* Module Interest Multi-check */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      Modul yang Ingin Diuji Coba:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {availableModules.map((mod) => {
                        const checked = formData.moduleInterest.includes(mod);
                        return (
                          <div
                            key={mod}
                            onClick={() => handleCheckboxToggle(mod)}
                            className={`p-2.5 rounded-xl border text-xs cursor-pointer flex items-center space-x-2 transition ${
                              checked
                                ? 'bg-blue-50 border-blue-400 text-blue-800 font-semibold'
                                : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => {}}
                              className="rounded text-blue-600 focus:ring-0 cursor-pointer"
                            />
                            <span className="truncate">{mod}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Pesan atau Kebutuhan Khusus
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Ceritakan tantangan absensi atau sistem payroll yang ingin Anda perbaiki..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:bg-white transition resize-none"
                    />
                  </div>

                  {errorMessage && (
                    <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
                      {errorMessage}
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 bg-blue-600 hover:bg-blue-700 active:scale-98 text-white rounded-full font-bold text-xs shadow-lg shadow-blue-500/25 transition flex items-center justify-center space-x-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Kirim Permintaan Demo & Konsultasi Gratis</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
