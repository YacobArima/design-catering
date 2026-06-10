import React from "react";
import { UtensilsCrossed, Phone, Mail, Clock, MapPin, Instagram, Facebook, ArrowUp } from "lucide-react";
import { GENERAL_INFO } from "../data";

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="bg-[#1F2421] text-[#FDFBF7] pt-16 pb-8 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-stone-850 border-stone-800">
          
          {/* Brand/Signature column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-[#FDFBF7] text-[#1F2421] p-2 rounded-lg">
                <UtensilsCrossed className="h-5 w-5" />
              </div>
              <div>
                <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#FDFBF7]">
                  SELARAS
                </span>
                <span className="text-[10px] uppercase block font-sans tracking-[0.25em] text-[#1B4D3E] font-extrabold -mt-1">
                  Catering
                </span>
              </div>
            </div>
            
            <p className="text-xs text-stone-400 font-sans leading-relaxed max-w-sm">
              Selaras Catering menyajikan hidangan berkualitas tinggi dengan resep khas nusantara otentik dan modern, disesuaikan secara khusus demi menyukseskan setiap momen sakral dan berharga Anda.
            </p>

            {/* Social icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href={`https://instagram.com/${GENERAL_INFO.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-stone-800 hover:bg-[#1B4D3E] text-stone-200 hover:text-white p-2.5 rounded-lg transition-colors cursor-pointer"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="bg-stone-800 hover:bg-[#1B4D3E] text-stone-200 hover:text-white p-2.5 rounded-lg transition-colors cursor-pointer"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${GENERAL_INFO.phone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-stone-800 hover:bg-[#1B4D3E] text-stone-200 hover:text-white p-2.5 rounded-lg transition-colors cursor-pointer"
                aria-label="WhatsApp"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif font-bold text-[#FDFBF7] text-sm tracking-wider uppercase">
              Tautan Navigasi
            </h4>
            <ul className="space-y-2 text-xs text-stone-400 font-sans">
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigate("home")}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Halaman Utama
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigate("menu")}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Daftar Paket Menu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigate("gallery")}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Galeri Penyajian
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigate("testimonials")}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Ulasan Pelanggan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigate("order")}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Pemesanan Online
                </button>
              </li>
            </ul>
          </div>

          {/* Info Details contact columns */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-serif font-bold text-[#FDFBF7] text-sm tracking-wider uppercase">
              Hubungi Rumah Selaras
            </h4>
           <ul className="space-y-3.5 text-xs text-stone-400 font-sans">
              <li className="flex items-start space-x-2.5">
                <MapPin className="h-4.5 w-4.5 text-[#1B4D3E] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{GENERAL_INFO.address}</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="h-4 w-4 text-[#1B4D3E] shrink-0" />
                <span>{GENERAL_INFO.phoneReadable}</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="h-4 w-4 text-[#1B4D3E] shrink-0" />
                <span>{GENERAL_INFO.email}</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Clock className="h-4 w-4 text-[#1B4D3E] shrink-0" />
                <span>{GENERAL_INFO.workingHours}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Legal copyrights details */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-stone-500 font-sans text-center sm:text-left">
            &copy; {new Date().getFullYear()} Selaras Catering. Hak Cipta Dilindungi. <br />
            Menghidangkan rasa, menyelaraskan kebersamaan.
          </p>

          <button
            onClick={handleScrollToTop}
            className="bg-stone-850 hover:bg-[#1B4D3E] text-stone-300 hover:text-white p-2.5 rounded-full border border-stone-800 hover:border-transparent transition-all cursor-pointer flex items-center justify-center bg-stone-800"
            aria-label="Kembali ke Atas"
          >
            <ArrowUp className="h-4.5 w-4.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
