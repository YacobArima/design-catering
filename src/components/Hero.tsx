import React from "react";
import { ChevronRight, Phone, Award, ShieldCheck, Clock, Check, Sparkles, HeartHandshake, Leaf, ShieldAlert, Utensils, Heart } from "lucide-react";
import { motion } from "motion/react";
import { GENERAL_INFO } from "../data";

interface HeroProps {
  setCurrentPage: (page: string) => void;
}

export default function Hero({ setCurrentPage }: HeroProps) {
  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // 8 Benefit Cards matching the pristine Framer template layout shown in the user's image
  const benefits = [
    {
      id: "b1",
      icon: <Award className="h-6 w-6 text-[#1B4D3E]" />,
      title: "Cita Rasa Nusantara",
      badge: "Premium Taste",
      desc: "Resep legendaris dengan rempah-rempah alami segar berkualitas tinggi asli Indonesia."
    },
    {
      id: "b2",
      icon: <Leaf className="h-6 w-6 text-[#1B4D3E]" />,
      title: "Bahan Organik Segar",
      badge: "Organic Sources",
      desc: "Dipasok dari perkebunan lokal berkelanjutan setiap subuh untuk menjaga gizi & nutrisi."
    },
    {
      id: "b3",
      icon: <Check className="h-6 w-6 text-[#1B4D3E]" />,
      title: "Sertifikasi Halal MUI",
      badge: "100% Halal Certified",
      desc: "Seluruh rantai suplai dan proses memasak dijamin halal murni, aman, serta berkah."
    },
    {
      id: "b4",
      icon: <ShieldCheck className="h-6 w-6 text-[#1B4D3E]" />,
      title: "Dapur Steril Higienis",
      badge: "HACCP Standards",
      desc: "Sertifikasi kebersihan berkala dengan standar pengawasan suhu makanan internasional."
    },
    {
      id: "b5",
      icon: <Utensils className="h-6 w-6 text-[#1B4D3E]" />,
      title: "Kustomisasi Interaktif",
      badge: "Interactive Customizer",
      desc: "Sesuaikan lauk pendamping, porsi, kue basah, hingga sayuran Anda langsung lewat web."
    },
    {
      id: "b6",
      icon: <Clock className="h-6 w-6 text-[#1B4D3E]" />,
      title: "Pengiriman On-Time",
      badge: "Precision Timing",
      desc: "Jaminan pengantaran tepat waktu lengkap dengan pengamanan box hangat anti-tumpah."
    },
    {
      id: "b7",
      icon: <HeartHandshake className="h-6 w-6 text-[#1B4D3E]" />,
      title: "Concierge Planning",
      badge: "24/7 Event Advisor",
      desc: "Didampingi penasihat kuliner ahli untuk memperhitungkan porsi yang pas bagi para tamu."
    },
    {
      id: "b8",
      icon: <Sparkles className="h-6 w-6 text-[#1B4D3E]" />,
      title: "Harga Transparan",
      badge: "Strictly Fair Pricing",
      desc: "Tanpa biaya tersembunyi. Kalkulasi harga transparan sesuai budget dari awal pemesanan."
    }
  ];

  return (
    <div>
      {/* SECTION 1: HERO SECTION */}
      <section id="hero" className="relative pt-36 pb-20 flex items-center bg-[#FAFCFB] overflow-hidden">
        {/* Subtle geometric dot background pattern for a clean, editorial look */}
        <div className="absolute inset-0 bg-[radial-gradient(#1B4D3E_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.04] pointer-events-none" />

        {/* Dynamic organic ambient blurs */}
        <div className="absolute -right-20 top-1/4 w-[450px] h-[450px] bg-emerald-100/20 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute left-10 bottom-10 w-[400px] h-[400px] bg-[#EAF3EE]/40 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* HER0 LEFT COLUMN: Text Content */}
            <div className="lg:col-span-7 flex flex-col justify-center text-left">
              
              {/* Tagline Badge in Healthy Botanical Green */}
              <motion.div 
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full w-fit mb-6 bg-[#EAF3EE] border border-[#CEE4D5]"
              >
                <span className="w-2 h-2 rounded-full bg-[#1B4D3E] animate-pulse" />
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#1B4D3E] font-extrabold">
                  Selaras Citra Rasa Premium
                </span>
              </motion.div>

              {/* Bold Editorial Heading */}
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6.5xl font-serif text-[#1F2421] leading-[1.1] tracking-tight mb-8"
              >
                Sajian Kuliner <br />
                <span className="text-[#1B4D3E] font-black italic tracking-normal font-sans">Seni & Tradisi Mewah</span> <br />
                di Setiap Momen Berharga
              </motion.h1>

              {/* Clean Editorial Description */}
              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-sm sm:text-base text-stone-600 leading-relaxed mb-10 max-w-2xl font-sans"
              >
                Selaras Catering menyajikan hidangan bercita rasa legendaris dengan standar tata saji artistik nan higienis. Kami berkomitmen memberikan pengalaman bersantap istimewa untuk hari pernikahan, konferensi korporat, maupun syukuran intim keluarga Anda.
              </motion.p>

              {/* Modern Buttons with Forest Green/Sage Theme */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12"
              >
                <button
                  onClick={() => handleNavigate("menu")}
                  className="bg-[#1B4D3E] hover:bg-[#123329] text-[#FAFCFB] font-mono text-[10px] font-bold uppercase tracking-widest text-center px-8 py-4.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer flex items-center justify-center space-x-2"
                >
                  <span>Lihat Pilihan Menu</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
                
                <a
                  href={`https://wa.me/${GENERAL_INFO.phone}?text=Halo%20Selaras%20Catering,%20saya%20tertarik%20untuk%20konsultasi%20mengenai%20layanan%20katering%20untuk%20acara%20saya.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-transparent hover:bg-[#EAF3EE]/40 text-[#1B4D3E] border border-[#1B4D3E] font-mono text-[10px] font-bold uppercase tracking-widest text-center px-8 py-4.5 rounded-full transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>Konsultasi Whatsapp</span>
                </a>
              </motion.div>

              {/* Social or quality badges underneath the button, as in the Framer template layout */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-wrap items-center gap-4 border-t border-stone-200/60 pt-6"
              >
                <div className="flex items-center space-x-1.5 text-xs text-[#1B4D3E] font-mono tracking-wide font-bold">
                  <div className="bg-[#EAF3EE] p-1 rounded-full">
                    <Check className="h-3 w-3" />
                  </div>
                  <span>100% Halal MUI</span>
                </div>
                <div className="flex items-center space-x-1.5 text-xs text-[#1B4D3E] font-mono tracking-wide font-bold">
                  <div className="bg-[#EAF3EE] p-1 rounded-full">
                    <Check className="h-3 w-3" />
                  </div>
                  <span>Tanpa MSG Tambahan</span>
                </div>
                <div className="flex items-center space-x-1.5 text-xs text-[#1B4D3E] font-mono tracking-wide font-bold">
                  <div className="bg-[#EAF3EE] p-1 rounded-full">
                    <Check className="h-3 w-3" />
                  </div>
                  <span>Garansi Pengiriman Tepat Waktu</span>
                </div>
              </motion.div>

            </div>

            {/* HERO RIGHT COLUMN: Overflowing Round Ceramic Plate layout with scattered tomatoes */}
            <div className="lg:col-span-5 relative flex justify-center items-center mt-12 lg:mt-0">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="relative w-[340px] h-[340px] sm:w-[420px] sm:h-[420px]"
              >
                {/* Behind circular soft gradient glow */}
                <div className="absolute inset-0 bg-[#1B4D3E]/5 rounded-full -z-10 animate-pulse" />

                {/* Main Ceramic Gourmet Plate Image */}
                <div className="w-full h-full rounded-full overflow-hidden border-[16px] border-white shadow-2xl relative z-10 transition-transform duration-[4s] hover:rotate-6 bg-[#FAFCFB]">
                  <img
                    src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800"
                    alt="Selaras Premium Plate Design"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Floating Fresh Pesto Sauce cup on bottom left */}
                <motion.div 
                  initial={{ x: -10, y: 10, opacity: 0 }}
                  animate={{ x: 0, y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="absolute -bottom-4 -left-4 w-28 h-28 rounded-full border-8 border-white shadow-xl overflow-hidden z-20 bg-stone-50"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=300" 
                    alt="Pesto Sauce"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>

                {/* Floating tomatoes basket or cluster on top right */}
                <motion.div 
                  initial={{ x: 20, y: -20, opacity: 0 }}
                  animate={{ x: 0, y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="absolute -top-6 -right-6 w-32 h-32 rounded-full border-8 border-white shadow-xl overflow-hidden z-20 bg-stone-50"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=300" 
                    alt="Fresh Cherry Tomatoes"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                
                {/* Visual circle rating badge */}
                <div className="absolute bottom-4 right-2 bg-[#1F2421] text-white py-2.5 px-4 rounded-xl shadow-lg z-20 border border-stone-800 text-left">
                  <span className="text-[8px] font-mono tracking-widest text-[#CEE4D5] block font-bold uppercase mb-0.5">RATING KEPUASAN</span>
                  <span className="font-serif text-xs font-bold font-sans">★ 4.9 / 5.0 Pelanggan</span>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: 8 BENEFITS BENTO-STYLE GRID SECTION */}
      <section className="bg-[#FAFCFB] pt-8 pb-24 border-t border-emerald-900/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section subtitle & title */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#1B4D3E] font-extrabold block mb-3">
              STANDAR LAYANAN SELARAS
            </span>
            <h2 className="text-3xl font-serif text-[#1F2421] tracking-tight">
              Mengapa Memilih Layanan Kami?
            </h2>
            <p className="text-stone-500 font-sans text-xs sm:text-sm mt-3 leading-relaxed">
              Kami membawa pendekatan holistik dalam menghidangkan makanan berkualitas, menjaga standar tertinggi di setiap tahap.
            </p>
          </div>

          {/* Grid Layout mimicking the Framer mockup precisely in structure */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="bg-[#EAF3EE]/40 hover:bg-[#EAF3EE]/70 border border-[#CEE4D5]/35 rounded-2xl p-6 transition-all duration-300 flex flex-col items-start text-left relative group hover:shadow-sm"
              >
                {/* Thin custom-color background for the clean visual icon */}
                <div className="bg-[#FAFCFB] border border-[#CEE4D5]/80 p-3 rounded-xl mb-4 group-hover:scale-105 transition-transform">
                  {item.icon}
                </div>
                
                {/* Title */}
                <h3 className="font-serif text-base font-bold text-[#1F2421] mb-1">
                  {item.title}
                </h3>

                {/* Light Green Subtag badge as seen in top cards */}
                <span className="text-[8px] font-mono uppercase font-extrabold text-[#1B4D3E] bg-[#EAF3EE] border border-[#CEE4D5]/60 px-2 py-0.5 rounded mb-3.5 tracking-wider">
                  {item.badge}
                </span>

                {/* Description body */}
                <p className="text-[11px] text-stone-500 leading-relaxed font-sans">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
