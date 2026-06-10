import React, { useState, useEffect } from "react";
import { Menu, X, UtensilsCrossed, MessageSquare } from "lucide-react";
import { GENERAL_INFO } from "../data";

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (page: string) => {
    setIsOpen(false);
    setCurrentPage(page);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <nav
      id="main-navbar"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 pt-4 px-4 sm:px-6 lg:px-8 pointer-events-none"
    >
      <div
        className={`mx-auto transition-all duration-500 pointer-events-auto ${
          isScrolled
            ? "max-w-5xl bg-[#FDFBF7]/95 backdrop-blur-md shadow-lg border border-[#F1ECE1] rounded-full px-6 py-3.5"
            : "max-w-7xl bg-transparent border-b border-[#F4EFE6]/50 px-4 py-5"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo - Elegant Wordmark */}
          <div
            onClick={() => handleNavigate("home")}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="bg-[#1F2421] text-[#FAFCFB] p-1.5 rounded-lg group-hover:bg-[#1B4D3E] transition-colors duration-300">
              <UtensilsCrossed className="h-4 w-4" />
            </div>
            <div>
              <span className="font-serif text-base sm:text-lg font-black tracking-tight text-[#1F2421]">
                SELARAS
              </span>
              <span className="text-[9px] uppercase block font-mono tracking-[0.25em] text-[#1B4D3E] font-extrabold -mt-1.5">
                Catering
              </span>
            </div>
          </div>

          {/* Desktop Nav Items - High end Monospace Editorial */}
          <div className="hidden md:flex items-center space-x-6">
            {[
              { id: "home", label: "BERANDA" },
              { id: "menu", label: "MENU PILIHAN" },
              { id: "gallery", label: "GALERI HIDANGAN" },
              { id: "testimonials", label: "TESTIMONI" },
              { id: "order", label: "HUBUNGI KAMI" }
            ].map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavigate(link.id)}
                  className={`font-mono text-[10px] tracking-[0.18em] font-bold uppercase transition-colors cursor-pointer relative py-1 ${
                    isActive ? "text-[#1B4D3E]" : "text-stone-600 hover:text-[#1F2421]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#1B4D3E] rounded" />
                  )}
                </button>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button
              onClick={() => handleNavigate("order")}
              className="bg-[#1B4D3E] hover:bg-[#123329] text-white font-mono text-[9px] tracking-widest uppercase font-bold px-5 py-2.5 rounded-full transition-all duration-300 hover:scale-105 cursor-pointer shadow-sm"
            >
              PESAN SEKARANG
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#1F2421] hover:text-[#1B4D3E] p-2 rounded-full hover:bg-[#EAF3EE] transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden mt-2 mx-auto max-w-sm bg-[#FDFBF7] border border-[#F1ECE1] shadow-xl rounded-2xl p-4 pointer-events-auto">
          <div className="space-y-1">
            {[
              { id: "home", label: "BERANDA" },
              { id: "menu", label: "MENU PILIHAN" },
              { id: "gallery", label: "GALERI HIDANGAN" },
              { id: "testimonials", label: "TESTIMONI" },
              { id: "order", label: "HUBUNGI KAMI" }
            ].map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavigate(link.id)}
                  className={`block w-full text-left px-4 py-3 rounded-xl text-xs font-mono font-bold tracking-widest uppercase transition-all ${
                    isActive ? "bg-[#EAF3EE] text-[#1B4D3E]" : "text-[#1F2421] hover:bg-stone-50"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <div className="pt-3 border-t border-stone-200 mt-2">
              <button
                onClick={() => handleNavigate("order")}
                className="w-full text-center bg-[#1B4D3E] hover:bg-[#123329] text-white font-sans text-xs font-bold uppercase tracking-widest py-3.5 rounded-xl block cursor-pointer transition-all active:scale-[0.98]"
              >
                Pesan Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
