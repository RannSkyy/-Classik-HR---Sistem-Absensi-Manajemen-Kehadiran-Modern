import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Search, MessageSquare, PhoneCall } from 'lucide-react';
import { faqs } from '../data/mockData';

export const FaqSection: React.FC<{ onContactClick: () => void }> = ({ onContactClick }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [query, setQuery] = useState<string>('');

  const filteredFaqs = faqs.filter(
    (f) =>
      f.q.toLowerCase().includes(query.toLowerCase()) ||
      f.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section id="faq" className="py-24 bg-slate-50 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold mb-4">
            <HelpCircle className="w-4 h-4" />
            <span>Pusat Informasi & Tanya Jawab</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Pertanyaan yang Sering Diajukan (FAQ)
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Pelajari lebih lanjut mengenai cara kerja keamanan biometrik, perlindungan Fake GPS, dan kepatuhan hukum ketenagakerjaan.
          </p>

          {/* Search Bar */}
          <div className="mt-6 max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Ketik kata kunci pertanyaan..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-full text-xs text-slate-800 placeholder-slate-400 shadow-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden transition"
              >
                <button
                  id={`faq-btn-${index}`}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-6 text-left flex justify-between items-center space-x-4 cursor-pointer hover:bg-slate-50/50 transition"
                >
                  <span className="font-bold text-sm sm:text-base text-slate-900 leading-snug">
                    {faq.q}
                  </span>
                  <div className={`p-1 rounded-full bg-slate-100 text-slate-500 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 bg-blue-100 text-blue-600' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 animate-in fade-in duration-150">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}

          {filteredFaqs.length === 0 && (
            <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">
              Tidak menemukan jawaban untuk pencarian Anda. Silakan hubungi tim kami langsung.
            </div>
          )}
        </div>

        {/* Still have questions CTA */}
        <div className="mt-12 p-6 sm:p-8 bg-blue-50 rounded-3xl border border-blue-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-blue-500/20">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-base text-slate-900">Masih Memiliki Pertanyaan Khusus?</h4>
              <p className="text-xs text-slate-600 mt-0.5">Tim konsultan HR & teknis kami siap membantu simulasi sistem di kantor Anda.</p>
            </div>
          </div>

          <button
            onClick={onContactClick}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold text-xs rounded-full shadow-md transition shrink-0 flex items-center space-x-2"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Konsultasi Gratis Sekarang</span>
          </button>
        </div>

      </div>
    </section>
  );
};
