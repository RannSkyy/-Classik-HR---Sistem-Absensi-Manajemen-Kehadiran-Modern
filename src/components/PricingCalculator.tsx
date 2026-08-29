import React, { useState } from 'react';
import { Check, Sparkles, ArrowRight, ShieldCheck, Zap, Calculator } from 'lucide-react';

export const PricingCalculator: React.FC<{ onSelectPlan: (planName: string) => void }> = ({ onSelectPlan }) => {
  const [employeeCount, setEmployeeCount] = useState<number>(50);
  const [isAnnual, setIsAnnual] = useState<boolean>(true);

  // IDR calculation
  const baseRatePerEmp = isAnnual ? 12500 : 15000;
  const monthlyTotal = employeeCount * baseRatePerEmp;
  const annualTotal = monthlyTotal * 12;
  const savingsPerYear = employeeCount * (15000 - 12500) * 12;

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(num);
  };

  const plans = [
    {
      name: 'Starter Cloud',
      target: '1 - 25 Karyawan',
      price: 'Rp 15.000',
      period: '/karyawan/bln',
      desc: 'Cocok untuk startup dan UMKM yang ingin mengganti mesin fingerprint konvensional.',
      features: [
        'Absensi Selfie Biometrik AI',
        'Geofencing GPS Multi-Cabang',
        'Manajemen Cuti & Izin Online',
        'Ekspor Laporan CSV/Excel',
        'Mobile App Android & iOS',
      ],
      popular: false,
      buttonText: 'Pilih Starter Cloud',
    },
    {
      name: 'Enterprise Pro',
      target: '25 - 500+ Karyawan',
      price: isAnnual ? 'Rp 12.500' : 'Rp 15.000',
      period: '/karyawan/bln',
      desc: 'Paket terlengkap mencakup 10 modul ESS, EWA Kasbon gaji instan, dan integrasi Payroll.',
      features: [
        'Semua fitur Starter Cloud',
        'Anti-Fake GPS Kernel Shield 3.0',
        'Kasbon EWA & Pinjaman Karyawan',
        'OCR Scan Reimbursement Nota',
        'Manajemen Lembur PP 35/2021',
        'Spaces & Peminjaman Fasilitas',
        'Dukungan Dedicated HR Consultant',
      ],
      popular: true,
      buttonText: 'Coba Enterprise Pro 14 Hari',
    },
    {
      name: 'Custom Corporate',
      target: '> 500 Karyawan',
      price: 'Hubungi Kami',
      period: 'Custom SLA & On-premise',
      desc: 'Integrasi kustom dengan Core Banking, SAP, Oracle HR, dan instalasi dedicated server.',
      features: [
        'Deployment On-Premise / Private Cloud',
        'Integrasi ERP, SAP, Oracle, Fingerprint',
        'Custom 9-Box Talent & KPI Matrix',
        'SLA Response Time 99.99%',
        'Pelatihan On-Site Seluruh Divisi',
      ],
      popular: false,
      buttonText: 'Konsultasi Corporate',
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold mb-4">
            <Calculator className="w-4 h-4" />
            <span>Investasi Transparan & Fleksibel</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Paket Berlangganan Sesuai Jumlah Staf
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Tanpa biaya setup tersembunyi. Mulai uji coba gratis 14 hari dengan akses seluruh fitur lengkap.
          </p>

          {/* Billing Cycle Switch */}
          <div className="mt-8 inline-flex items-center p-1.5 bg-slate-100 rounded-full border border-slate-200">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition ${
                !isAnnual ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Tagihan Bulanan
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition flex items-center space-x-1.5 ${
                isAnnual ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Tahunan</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-400 text-slate-900">
                HEMAT 20%
              </span>
            </button>
          </div>
        </div>

        {/* Interactive Estimator Slider Box */}
        <div className="max-w-4xl mx-auto mb-16 p-8 bg-slate-900 text-white rounded-3xl shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 blur-3xl pointer-events-none rounded-full" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
            <div className="md:col-span-7 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                  Simulasi Biaya Karyawan
                </span>
                <span className="font-mono text-xl font-black text-white px-3 py-1 bg-slate-800 rounded-xl border border-slate-700">
                  {employeeCount} Karyawan
                </span>
              </div>

              <input
                type="range"
                min="10"
                max="500"
                step="5"
                value={employeeCount}
                onChange={(e) => setEmployeeCount(Number(e.target.value))}
                className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />

              <div className="flex justify-between text-xs text-slate-400">
                <span>10 Karyawan</span>
                <span>250 Karyawan</span>
                <span>500+ Karyawan</span>
              </div>

              <div className="flex items-center space-x-2 text-xs text-slate-300 pt-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Termasuk penyimpanan cloud tak terbatas, update AI berkala, & garansi SLA.</span>
              </div>
            </div>

            {/* Price Total Card */}
            <div className="md:col-span-5 p-6 bg-slate-800/90 rounded-2xl border border-slate-700 text-center space-y-2">
              <p className="text-xs text-slate-400 font-medium">Perkiraan Biaya Bulanan</p>
              <p className="font-mono text-3xl font-extrabold text-blue-400 tracking-tight">
                {formatIDR(monthlyTotal)}
              </p>
              <p className="text-xs text-slate-400">
                {isAnnual ? `Total ${formatIDR(annualTotal)} / tahun` : 'Ditagih setiap bulan'}
              </p>
              {isAnnual && (
                <p className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/60 py-1 px-2 rounded-lg inline-block">
                  Hemat {formatIDR(savingsPerYear)}/tahun!
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Pricing 3-Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                plan.popular
                  ? 'bg-blue-600 text-white shadow-2xl shadow-blue-500/25 ring-4 ring-blue-600/30 -translate-y-2'
                  : 'bg-white text-slate-900 border border-slate-200/90 shadow-sm hover:shadow-xl'
              }`}
            >
              <div>
                {plan.popular && (
                  <span className="inline-block px-3 py-1 rounded-full text-[10px] font-extrabold bg-white text-blue-700 uppercase tracking-wider mb-4 shadow-xs">
                    Paling Banyak Dipilih
                  </span>
                )}
                
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className={`text-xs mt-1 ${plan.popular ? 'text-blue-100' : 'text-slate-500'}`}>
                  {plan.target}
                </p>

                <div className="mt-6 mb-4 flex items-baseline space-x-1">
                  <span className="text-3xl font-extrabold font-mono tracking-tight">{plan.price}</span>
                  <span className={`text-xs ${plan.popular ? 'text-blue-200' : 'text-slate-500'}`}>
                    {plan.period}
                  </span>
                </div>

                <p className={`text-xs leading-relaxed mb-6 ${plan.popular ? 'text-blue-100' : 'text-slate-600'}`}>
                  {plan.desc}
                </p>

                <div className={`space-y-3 pt-6 border-t ${plan.popular ? 'border-blue-500/50' : 'border-slate-100'}`}>
                  {plan.features.map((feat, i) => (
                    <div key={i} className="flex items-start space-x-2.5 text-xs">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${plan.popular ? 'text-white' : 'text-blue-600'}`} />
                      <span className={plan.popular ? 'text-blue-50' : 'text-slate-700'}>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8">
                <button
                  id={`select-plan-${plan.name.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => onSelectPlan(plan.name)}
                  className={`w-full py-3 px-4 rounded-full font-bold text-xs shadow-md transition flex items-center justify-center space-x-2 ${
                    plan.popular
                      ? 'bg-white hover:bg-slate-100 text-blue-700'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  <span>{plan.buttonText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
