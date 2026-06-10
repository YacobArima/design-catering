import React, { useState } from "react";
import { X, Search, Sparkles, Filter, ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryImage {
  id: string;
  category: "prasmanan" | "rice_box" | "tumpeng" | "snack";
  title: string;
  description: string;
  url: string;
}

const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "g1",
    category: "prasmanan",
    title: "Setup Buffet Pernikahan Mewah",
    description: "Penataan meja buffet dengan bunga anggrek segar, lilin aromaterapi, dan peralatan chaffing dish premium antik.",
    url: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "g2",
    category: "rice_box",
    title: "Rice Box Premium Kebayoran",
    description: "Kemasan kotak kokoh dengan sleeve artistik khusus, berisi nasi mandhi, empal suwir, dan tumisan segar higienis.",
    url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "g3",
    category: "tumpeng",
    title: "Nasi Tumpeng Agung Selaras",
    description: "Sajian tumpeng kuning setinggi 4 tingkat dengan hiasan seni ukiran sayur wortel dan timun untuk upacara launching kantor.",
    url: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "g4",
    category: "snack",
    title: "Executive Coffee Break Selection",
    description: "Susunan pia buah nan manis bersinar, risol daging asap meleleh, dan kue lapis pandan wangi legendaris.",
    url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "g5",
    category: "prasmanan",
    title: "Traditional Sweet Dessert Station",
    description: "Aneka hidangan pencuci mulut yang manis: Es dawet ayu banjarnegara, pudding kelapa muda, dan iris buah melon madu segar.",
    url: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "g6",
    category: "prasmanan",
    title: "Live Cooking Station - Sate Lilit Bali",
    description: "Sajian sate lilit ikan tenggiri bakar segar yang dimasak langsung di tempat acara untuk menyuguhkan aroma panggangan kelapa.",
    url: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=800"
  }
];

interface GalleryProps {
  isPreview?: boolean;
  onViewFull?: () => void;
}

export default function Gallery({ isPreview = false, onViewFull }: GalleryProps) {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages = activeTab === "all"
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === activeTab);

  const displayImages = isPreview ? GALLERY_IMAGES.slice(0, 3) : filteredImages;

  const openLightbox = (index: number) => {
    // Find absolute index in full list if needed, or based on filteredImages
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => (prev === 0 ? displayImages.length - 1 : prev! - 1));
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => (prev === displayImages.length - 1 ? 0 : prev! + 1));
  };

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-[#FDFBF7] to-[#F9F6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="md:flex md:items-end md:justify-between mb-16">
          <div className="max-w-2xl text-left">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#1B4D3E] font-extrabold block mb-3">
              GALERI DOKUMENTASI KLASIK
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#1F2421] tracking-tight mb-4">
              Estetika Kuliner & Presisi Penyajian
            </h2>
            <p className="text-[#595551] font-sans text-xs sm:text-sm leading-relaxed">
              Setiap foto diabadikan langsung dari perhelatan otentik klien kami. Komitmen kami terpancar dalam harmoni rasa, kebersihan maksimal, serta presentasi hidangan yang menggugah selera.
            </p>
          </div>

          {/* Inline filters - Exquisite minimal pill forms */}
          {!isPreview && (
            <div className="mt-8 md:mt-0 flex flex-wrap gap-1.5 bg-[#EAF3EE]/40 p-1.5 rounded-full border border-[#CEE4D5]/35">
              {[
                { id: "all", label: "SEMUA" },
                { id: "prasmanan", label: "BUFFET / PRASMANAN" },
                { id: "rice_box", label: "NASI KOTAK" },
                { id: "tumpeng", label: "NASI TUMPENG" },
                { id: "snack", label: "SNACKS" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 text-[9px] font-mono tracking-wider font-bold rounded-full transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-[#1B4D3E] text-white shadow-sm"
                      : "text-stone-600 hover:text-stone-900 hover:bg-[#EAF3EE]/45"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Gallery Grid - Bento structure */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayImages.map((image, idx) => (
            <div
              key={image.id}
              onClick={() => openLightbox(idx)}
              className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-[#CEE4D5]/35 hover:border-[#1B4D3E]/30 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#FAFCFB] p-2">
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.03] rounded-2xl"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-4 bottom-4 bg-[#1F2421]/90 backdrop-blur-md px-4 py-3 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-left">
                  <span className="text-[8px] font-mono tracking-widest uppercase bg-[#1B4D3E] text-white px-2 py-0.5 rounded-md mb-1 inline-block">
                    {image.category === "prasmanan" ? "Prasmanan" : image.category === "rice_box" ? "Rice Box" : image.category === "tumpeng" ? "Tumpeng" : "Snacks"}
                  </span>
                  <h4 className="text-xs font-serif font-black text-white">{image.title}</h4>
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-serif font-black text-[#1F2421] text-base group-hover:text-[#1B4D3E] transition-colors">
                    {image.title}
                  </h3>
                  <p className="text-[11px] text-stone-500 leading-relaxed font-sans mt-2 line-clamp-2">
                    {image.description}
                  </p>
                </div>
                <div className="text-[9px] font-mono font-bold text-[#1B4D3E] tracking-widest uppercase group-hover:translate-x-1 transition-transform inline-flex items-center space-x-1 mt-4">
                  <span>LIHAT FOTO LEBAR</span>
                  <span>&rarr;</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {isPreview && onViewFull && (
          <div className="flex justify-center mt-12">
            <button
              onClick={onViewFull}
              className="px-8 py-3.5 bg-[#1B4D3E] hover:bg-[#123329] text-[#FAFCFB] rounded-full text-center text-xs font-mono font-bold tracking-widest uppercase shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex items-center space-x-2"
            >
              <span>Lihat Seluruh Galeri Foto Kami</span>
              <span>&rarr;</span>
            </button>
          </div>
        )}

      </div>

      {/* LIGHTBOX LAYOUT MODAL */}
      {lightboxIndex !== null && (() => {
        const activeImg = displayImages[lightboxIndex];
        return (
          <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4">
            
            {/* Close Button overlay */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-[#FDFBF7]/80 hover:text-[#FDFBF7] bg-[#1F2421]/50 p-2.5 rounded-full hover:bg-stone-800/80 transition-colors cursor-pointer"
              aria-label="Tutup"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Left Prev Arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-4 sm:left-8 text-[#FDFBF7] bg-[#1F2421]/50 p-3 rounded-full hover:bg-stone-800/80 transition-colors cursor-pointer"
              aria-label="Sebelumnya"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Content Container */}
            <div className="max-w-4xl w-full flex flex-col items-center bg-[#1F2421] rounded-2xl overflow-hidden border border-stone-800 shadow-2xl">
              <div className="w-full h-[300px] sm:h-[450px] md:h-[500px] bg-black flex items-center justify-center">
                <img
                  src={activeImg.url}
                  alt={activeImg.title}
                  className="max-h-full max-w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Image Legend Metadata / Captions */}
              <div className="w-full bg-[#1F2421] px-6 py-5 text-left border-t border-stone-800">
                <div className="flex items-center space-x-2 mb-1.5">
                  <span className="text-[8px] font-mono font-extrabold tracking-widest text-[#1B4D3E] bg-[#EAF3EE] px-2 py-0.5 rounded-lg uppercase">
                    {activeImg.category.replace("_", " ")}
                  </span>
                  <span className="text-stone-400 text-xs font-mono">
                    Foto {lightboxIndex + 1} dari {filteredImages.length}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-lg text-white">
                  {activeImg.title}
                </h3>
                <p className="text-xs text-stone-300 font-sans mt-1 leading-relaxed max-w-2xl">
                  {activeImg.description}
                </p>
              </div>

            </div>

            {/* Right Next Arrow */}
            <button
              onClick={handleNext}
              className="absolute right-4 sm:right-8 text-[#FDFBF7] bg-[#1F2421]/50 p-3 rounded-full hover:bg-stone-800/80 transition-colors cursor-pointer"
              aria-label="Berikutnya"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

          </div>
        );
      })()}

    </section>
  );
}
