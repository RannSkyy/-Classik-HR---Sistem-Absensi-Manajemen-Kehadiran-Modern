import React from 'react';
import { ShieldCheck, MapPin, Sparkles, Smartphone, Award, CheckCircle, Zap } from 'lucide-react';
import { trustedCompanies } from '../data/mockData';

export const VelocityScroll: React.FC = () => {
  const highlights = [
    { text: 'Anti-Fake GPS Shield 3.0', icon: ShieldCheck, color: 'text-blue-500' },
    { text: '3D Face Liveness AI Detection', icon: Sparkles, color: 'text-purple-500' },
    { text: 'Geofencing Radius Presisi <5m', icon: MapPin, color: 'text-emerald-500' },
    { text: 'Sinkronisasi Payroll 1-Klik', icon: Zap, color: 'text-amber-500' },
    { text: 'Kasbon EWA Instan 24/7', icon: Award, color: 'text-pink-500' },
    { text: 'OCR Reimbursement Otomatis', icon: CheckCircle, color: 'text-teal-500' },
    { text: 'Dukungan iOS & Android Native', icon: Smartphone, color: 'text-sky-500' },
  ];

  return (
    <div className="py-10 bg-slate-900 text-white overflow-hidden relative border-y border-slate-800">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-24 bg-blue-600/20 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-24 bg-emerald-600/20 blur-3xl pointer-events-none" />

      {/* Ticker Row 1: Core Technologies / Capabilities */}
      <div className="flex space-x-6 whitespace-nowrap animate-marquee">
        {[...highlights, ...highlights, ...highlights].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={`tech-${idx}`}
              className="inline-flex items-center space-x-2.5 px-5 py-2.5 rounded-full bg-slate-800/80 border border-slate-700/60 backdrop-blur-md text-sm font-semibold shadow-xs"
            >
              <Icon className={`w-4 h-4 ${item.color}`} />
              <span className="text-slate-200">{item.text}</span>
            </div>
          );
        })}
      </div>

      {/* Ticker Row 2: Trusted Enterprise Partners (Opposite Direction) */}
      <div className="flex space-x-8 whitespace-nowrap mt-4 animate-marquee-reverse">
        {[...trustedCompanies, ...trustedCompanies, ...trustedCompanies].map((comp, idx) => (
          <div
            key={`comp-${idx}`}
            className="inline-flex items-center space-x-3 px-4 py-1.5 rounded-xl bg-slate-800/40 border border-slate-800 text-xs font-medium text-slate-400 hover:text-white transition"
          >
            <span className="w-6 h-6 rounded-md bg-blue-600/30 text-blue-400 font-bold flex items-center justify-center text-[10px]">
              {comp.logo}
            </span>
            <span>{comp.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
