import React from 'react';
import { X, Heart, Calendar, UserCheck, Share2 } from 'lucide-react';
import { AnnouncementItem } from '../types';

interface AnnouncementModalProps {
  announcement: AnnouncementItem | null;
  onClose: () => void;
}

export const AnnouncementModal: React.FC<AnnouncementModalProps> = ({
  announcement,
  onClose,
}) => {
  if (!announcement) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Banner image */}
        <div className="relative h-56 w-full">
          <img
            src={announcement.imageUrl}
            alt={announcement.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <button
            id="close-announcement-modal-btn"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-pink-500 text-white inline-block mb-1.5">
              {announcement.category}
            </span>
            <h3 className="text-lg font-bold leading-tight">{announcement.title}</h3>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
          <div className="flex items-center justify-between text-xs text-slate-500 pb-3 border-b border-slate-100">
            <div className="flex items-center space-x-2">
              <Calendar className="w-3.5 h-3.5" />
              <span>{announcement.date}</span>
            </div>
            <div className="flex items-center space-x-2">
              <UserCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>{announcement.author}</span>
            </div>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed font-normal">
            {announcement.content}
          </p>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/70 text-xs text-slate-600">
            <p className="font-semibold text-slate-800 mb-1">Catatan Manajemen PT. Classik Creactive:</p>
            <p>Seluruh dokumentasi kegiatan dan sertifikat partisipasi dapat diunduh melalui portal HRIS menu Pelatihan & Aktivitas.</p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-600">
            <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
            <span>{announcement.likes} Rekan Kerja Menyukai</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => alert('Tautan pengumuman berhasil disalin!')}
              className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition text-xs font-semibold flex items-center space-x-1.5"
            >
              <Share2 className="w-4 h-4" />
              <span>Bagikan</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-full text-xs font-semibold transition"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
