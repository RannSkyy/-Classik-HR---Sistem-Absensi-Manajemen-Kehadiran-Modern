import React from 'react';
import { sampleAnnouncements } from '../data/mockData';
import { AnnouncementItem } from '../types';
import { Sparkles, Calendar, Heart, ArrowRight } from 'lucide-react';

interface AnnouncementsSectionProps {
  onSelectAnnouncement: (ann: AnnouncementItem) => void;
}

export const AnnouncementsSection: React.FC<AnnouncementsSectionProps> = ({ onSelectAnnouncement }) => {
  return (
    <section id="announcements" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-pink-100 text-pink-700 text-xs font-bold mb-3">
              <Sparkles className="w-4 h-4" />
              <span>Komunikasi & Budaya Perusahaan</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Kanal Berita & Pengumuman Internal
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Sampaikan informasi penting, kebijakan baru, dan dokumentasi acara kantor langsung ke ponsel karyawan.
            </p>
          </div>

          <button
            onClick={() => onSelectAnnouncement(sampleAnnouncements[0])}
            className="mt-4 md:mt-0 inline-flex items-center space-x-1.5 text-sm font-bold text-pink-600 hover:text-pink-700 transition"
          >
            <span>Lihat Semua Pengumuman</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Announcements 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sampleAnnouncements.map((ann) => (
            <div
              key={ann.id}
              onClick={() => onSelectAnnouncement(ann)}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col cursor-pointer"
            >
              {/* Image Banner */}
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={ann.imageUrl}
                  alt={ann.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-pink-500 text-white shadow-md">
                    {ann.category}
                  </span>
                </div>
              </div>

              {/* Text Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-2 text-xs text-slate-400 mb-2">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{ann.date}</span>
                  </div>
                  <h3 className="font-bold text-base text-slate-900 group-hover:text-pink-600 transition leading-snug line-clamp-2">
                    {ann.title}
                  </h3>
                  <p className="mt-2.5 text-xs text-slate-500 line-clamp-3 leading-relaxed">
                    {ann.excerpt}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-1.5 text-slate-500">
                    <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
                    <span className="font-medium">{ann.likes} suka</span>
                  </div>
                  <span className="font-bold text-pink-600 group-hover:translate-x-1 transition-transform inline-flex items-center space-x-1">
                    <span>Baca Lengkap</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
