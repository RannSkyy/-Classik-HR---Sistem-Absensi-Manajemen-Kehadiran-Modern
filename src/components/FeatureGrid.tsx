import React, { useState } from 'react';
import { 
  Search, Clock, Edit3, Briefcase, FileText, 
  LayoutGrid, RotateCw, Users, Car, CreditCard, 
  Wallet, ArrowRight, Sparkles, Filter
} from 'lucide-react';
import { appModules } from '../data/mockData';
import { AppModuleItem } from '../types';

interface FeatureGridProps {
  onSelectModule: (mod: AppModuleItem) => void;
}

export const FeatureGrid: React.FC<FeatureGridProps> = ({ onSelectModule }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'Semua 10 Modul' },
    { id: 'attendance', label: 'Kehadiran & Lembur' },
    { id: 'finance', label: 'Kasbon & Finansial' },
    { id: 'operations', label: 'Fasilitas & Spaces' },
    { id: 'hr', label: 'Talent & Performa' },
  ];

  const filteredModules = appModules.filter((mod) => {
    const matchesCategory = selectedCategory === 'all' || mod.category === selectedCategory;
    const matchesSearch = mod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          mod.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Clock': return <Clock className="w-6 h-6 text-amber-500" />;
      case 'Edit3': return <Edit3 className="w-6 h-6 text-emerald-500" />;
      case 'Briefcase': return <Briefcase className="w-6 h-6 text-pink-500" />;
      case 'FileText': return <FileText className="w-6 h-6 text-blue-500" />;
      case 'LayoutGrid': return <LayoutGrid className="w-6 h-6 text-amber-600" />;
      case 'Clock8': return <RotateCw className="w-6 h-6 text-teal-600" />;
      case 'Users': return <Users className="w-6 h-6 text-rose-500" />;
      case 'Car': return <Car className="w-6 h-6 text-sky-500" />;
      case 'CreditCard': return <CreditCard className="w-6 h-6 text-amber-600" />;
      case 'Wallet': return <Wallet className="w-6 h-6 text-emerald-600" />;
      default: return <Clock className="w-6 h-6 text-blue-500" />;
    }
  };

  return (
    <section id="modules" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold mb-4">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>Ekosistem Lengkap Karyawan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            10 Layanan Esensial dalam Satu Genggaman
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Sesuai ikon pada aplikasi PT. Classik Creactive, seluruh kebutuhan absensi, perizinan, fasilitas, hingga kasbon gaji dapat diakses secara instan.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-100">
          {/* Category Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                  selectedCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari modul (contoh: Kasbon, Lembur)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
            />
          </div>
        </div>

        {/* 10 Modules Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {filteredModules.map((mod) => (
            <div
              key={mod.id}
              onClick={() => onSelectModule(mod)}
              className="group p-5 rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-blue-300 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-xs transition-transform group-hover:scale-110 ${mod.bgColor}`}>
                    {renderIcon(mod.iconName)}
                  </div>
                  {mod.badge && (
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold">
                      {mod.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition">
                  {mod.name}
                </h3>
                <p className="mt-1.5 text-xs text-slate-500 line-clamp-3 leading-relaxed">
                  {mod.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600 group-hover:text-blue-700">
                <span>Pelajari Detail</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
