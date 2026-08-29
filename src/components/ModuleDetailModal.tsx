import React from 'react';
import { X, CheckCircle2, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { AppModuleItem } from '../types';

interface ModuleDetailModalProps {
  module: AppModuleItem | null;
  onClose: () => void;
  onTryInSimulator: () => void;
}

export const ModuleDetailModal: React.FC<ModuleDetailModalProps> = ({
  module,
  onClose,
  onTryInSimulator,
}) => {
  if (!module) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Ribbon */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${module.bgColor}`}>
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-lg text-slate-900">{module.name}</h3>
                {module.badge && (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-700">
                    {module.badge}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500">PT. Classik Creactive Service Module</p>
            </div>
          </div>

          <button
            id="close-module-modal-btn"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-1.5">{module.details.title}</h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{module.details.summary}</p>
          </div>

          {/* Key Capabilities */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Fitur & Kemampuan Unggulan
            </h5>
            <div className="space-y-2">
              {module.details.capabilities.map((cap, i) => (
                <div key={i} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            {module.details.stats.map((stat, i) => (
              <div key={i} className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 text-center">
                <p className="text-lg font-extrabold text-blue-600 font-mono">{stat.value}</p>
                <p className="text-[11px] font-semibold text-slate-500 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
          <button
            id="modal-cancel-btn"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition"
          >
            Tutup
          </button>

          <button
            id="modal-try-simulator-btn"
            onClick={() => {
              onClose();
              onTryInSimulator();
            }}
            className="inline-flex items-center space-x-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full text-xs font-bold shadow-md shadow-blue-500/20 transition"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Coba Alur Absensi di Demo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
