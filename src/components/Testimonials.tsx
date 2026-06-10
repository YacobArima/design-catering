import React from "react";
import { Star, MessageSquareCode, Heart, CheckCircle2, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data";

interface TestimonialsProps {
  isPreview?: boolean;
  onViewFull?: () => void;
}

export default function Testimonials({ isPreview = false, onViewFull }: TestimonialsProps) {
  // Let's attach beautiful, high-quality catering food photos for each card as shown in the template
  const dishPhotos = [
    "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=500", // Corporate Buffet Setup
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=500", // Traditional Indonesian Family Meal
    "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=500"  // Tumpeng Prasmanan Close-Up
  ];

  const feedbackHeadlines = [
    "Higienis & Sangat Profesional",
    "Sajian Megah, Tamu Sangat Puas!",
    "Tumpeng Artistik Berkelas Tinggi"
  ];

  const testimonialsToDisplay = isPreview ? TESTIMONIALS.slice(0, 3) : TESTIMONIALS;

  return (
    <section id="testimonials" className="py-24 bg-[#FAFCFB] border-t border-stone-200/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with "Taly Feedback" style layout */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#1B4D3E] font-extrabold block mb-3">
            TALY FEEDBACK & STORIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#1F2421] tracking-tight mb-4">
            Ulasan Kepuasan Dari Meja Kami
          </h2>
          <p className="text-stone-500 font-sans text-xs sm:text-sm leading-relaxed max-w-xl mx-auto">
            Kepuasan cita rasa serta kebersihan servis adalah prioritas mutlak kami. Simak cerita kehangatan dari para pelanggan di berbagai perhelatan istimewa.
          </p>
          <div className="flex justify-center items-center space-x-1.5 mt-4">
            <span className="w-6 h-1 rounded bg-[#1B4D3E]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#1B4D3E]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#1B4D3E]" />
          </div>
        </div>

        {/* Overhauled Testimonials Grid matching the mockup precisely */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsToDisplay.map((testi, idx) => {
            return (
              <div
                key={testi.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#CEE4D5]/30 hover:border-[#1B4D3E]/30 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Beautiful crisp plate image at the top of the card with precise offset padding option */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100 p-2 pb-0">
                    <img
                      src={dishPhotos[idx % dishPhotos.length]}
                      alt="Gourmet Plated Craft"
                      className="w-full h-full object-cover rounded-2xl transition-transform duration-700 hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Event Type Floating Label */}
                    <div className="absolute top-4 right-4 bg-[#1F2421]/90 backdrop-blur-md px-2.5 py-1 rounded-md text-[9px] font-mono tracking-widest text-[#FAFCFB] font-extrabold uppercase">
                      {testi.eventType}
                    </div>
                  </div>

                  {/* Body Text */}
                  <div className="p-6 text-left">
                    {/* Star ratings */}
                    <div className="flex space-x-0.5 text-amber-500 mb-3">
                      {[...Array(testi.rating)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                      ))}
                    </div>

                    <h3 className="font-serif text-base font-black text-[#1F2421] mb-2 leading-tight">
                      {feedbackHeadlines[idx] || "Sangat Direkomendasikan"}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-stone-500 leading-relaxed font-sans mb-4 italic">
                      "{testi.message}"
                    </p>
                  </div>
                </div>

                {/* Profile detail at footer of the card */}
                <div className="px-6 pb-6 pt-4 border-t border-stone-100 flex items-center justify-between">
                  <div className="flex items-center space-x-3.5">
                    <img
                      src={testi.avatar}
                      alt={testi.name}
                      className="w-10 h-10 object-cover rounded-full border border-stone-200"
                      referrerPolicy="no-referrer"
                    />
                    <div className="text-left">
                      <h4 className="font-serif font-black text-[#1F2421] text-xs leading-none mb-1">
                        {testi.name}
                      </h4>
                      <p className="text-[9px] text-[#1B4D3E] font-mono uppercase tracking-wider font-extrabold">
                        {testi.role.split("-")[0].trim()}
                      </p>
                    </div>
                  </div>
                  
                  {/* Clean verified seal / checkmark mimicking bottom section badges */}
                  <div className="text-[#1B4D3E]/80 flex items-center space-x-1 bg-[#EAF3EE] py-1 px-2 rounded-md">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#1B4D3E]" />
                    <span className="text-[8px] font-mono tracking-wide font-extrabold">VERIFIED</span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* View all button overlay */}
        {isPreview && onViewFull && (
          <div className="flex justify-center mt-12 pb-4">
            <button
              onClick={onViewFull}
              className="px-8 py-4 bg-[#1B4D3E] hover:bg-[#123329] text-white rounded-full text-center text-xs font-mono font-bold tracking-widest uppercase shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex items-center space-x-2"
            >
              <span>Baca Semua Ulasan</span>
              <span>&rarr;</span>
            </button>
          </div>
        )}

        {/* Elegant organic green quote banner below */}
        {!isPreview && (
          <div className="bg-[#EAF3EE] border border-[#CEE4D5]/65 rounded-3xl p-6 sm:p-8 mt-16 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-left">
            <div className="space-y-1.5">
              <h4 className="font-serif font-bold text-[#1F2421] text-base sm:text-lg flex items-center space-x-1.5">
                <Heart className="h-4.5 w-4.5 text-red-600 fill-red-600 shrink-0" />
                <span>Ingin Menyusun Kombinasi Hidangan Sendiri?</span>
              </h4>
              <p className="text-xs text-stone-650 max-w-2xl font-sans">
                Tim head chef rujukan kami siap merancang citarasa masakan impian sesuai selera prasmanan Anda. Konsultasikan jumlah porsi dan kustomisasi menu secara bebas.
              </p>
            </div>
            <a
              href="#order"
              className="bg-[#1B4D3E] hover:bg-[#123329] text-white text-xs font-mono font-bold uppercase tracking-widest px-6 py-3.5 rounded-full text-center whitespace-nowrap cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95"
            >
              Kustom Suku Cadang Menu
            </a>
          </div>
        )}

      </div>
    </section>
  );
}
