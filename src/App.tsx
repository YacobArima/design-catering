import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import InteractiveMenu from "./components/InteractiveMenu";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import OrderForm from "./components/OrderForm";
import Footer from "./components/Footer";
import { MenuItem } from "./types";

export default function App() {
  // Global page state for virtual navigation routing (home, menu, gallery, testimonials, order)
  const [currentPage, setCurrentPage] = useState<"home" | "menu" | "gallery" | "testimonials" | "order">("home");

  // Dynamic SEO-friendly titles and meta descriptions for search engine visibility
  useEffect(() => {
    let title = "Selaras Catering - Jasa Katering Prasmanan & Nasi Kotak Premium Jakarta";
    let description = "Selaras Catering menyediakan katering prasmanan, nasi kotak (rice box), nasi tumpeng, dan snack box premium di Jakarta. Cita rasa nusantara otentik, higienis, dan kustomisasi menu interaktif.";

    switch (currentPage) {
      case "home":
        title = "Selaras Catering - Jasa Katering Prasmanan & Nasi Kotak Premium Jakarta";
        description = "Selaras Catering menyediakan katering prasmanan, nasi kotak (rice box), nasi tumpeng, dan snack box premium di Jakarta. Cita rasa nusantara otentik, higienis, dan kustomisasi menu interaktif.";
        break;
      case "menu":
        title = "Menu Nusantara Premium & Kustomisasi Catering | Selaras Catering";
        description = "Eksplorasi paket katering premium dari Selaras Catering. Nikmati prasmanan royal, nasi bento lezat, tumpeng megah, dan snack box dengan kalkulator porsi instan.";
        break;
      case "gallery":
        title = "Galeri Pembuatan & Penyajian Hidangan Mewah | Selaras Catering";
        description = "Lihat sajian foto prasmanan dekoratif, rice box higienis, snack eksklusif, dan penataan tumpeng agung istimewa dari dapur profesional Selaras Catering.";
        break;
      case "testimonials":
        title = "Ulasan & Testimoni Pelanggan Setia | Selaras Catering";
        description = "Baca kisah sukses acara pernikahan, rapat direksi BUMN, gathering, dan syukuran rumah baru berkah kerja keras tim katering handal Selaras Catering.";
        break;
      case "order":
        title = "Hubungi Kami & Pemesanan Online Mudah | Selaras Catering";
        description = "Pesan katering impian Anda dengan kalkulator harga transparan. Kustomisasi porsi dan kirim detail pesanan langsung via WhatsApp ke tim CS Selaras Catering.";
        break;
      default:
        break;
    }

    // Set Document Title
    document.title = title;

    // Set Meta Description
    let metaDescriptionElement = document.querySelector('meta[name="description"]');
    if (metaDescriptionElement) {
      metaDescriptionElement.setAttribute("content", description);
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = description;
      document.head.appendChild(meta);
    }
  }, [currentPage]);

  // Global synchronized state linking Interactive Menu with Checkout Order Form
  const [selectedMenu, setSelectedMenu] = useState<MenuItem | null>(null);
  const [selectedPax, setSelectedPax] = useState<number>(30);
  const [selectedOptionsRecap, setSelectedOptionsRecap] = useState<{ [category: string]: string[] }>({});
  const [selectedNotes, setSelectedNotes] = useState<string>("");

  const handleSelectMenu = (
    menu: MenuItem,
    pax: number,
    options: { [category: string]: string[] },
    extraNotes: string
  ) => {
    setSelectedMenu(menu);
    setSelectedPax(pax);
    setSelectedOptionsRecap(options);
    setSelectedNotes(extraNotes);
    // Redirect to Order Page automatically
    setCurrentPage("order");
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleResetSelection = () => {
    setSelectedMenu(null);
    setSelectedPax(30);
    setSelectedOptionsRecap({});
    setSelectedNotes("");
  };

  const handlePageTransit = (page: "home" | "menu" | "gallery" | "testimonials" | "order") => {
    setCurrentPage(page);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] selection:bg-amber-850 selection:text-white flex flex-col justify-between">
      <div>
        {/* Visual Navigation Bar */}
        <Navbar currentPage={currentPage} setCurrentPage={(p) => handlePageTransit(p as any)} />

        {/* Dynamic page content wrapper */}
        {currentPage === "home" && (
          <main>
            {/* Hero Welcome banner */}
            <Hero setCurrentPage={(p) => handlePageTransit(p as any)} />

            {/* High-class Catering Menu Calculator (Preview) */}
            <InteractiveMenu
              onSelectMenu={handleSelectMenu}
              isPreview={true}
              onViewFull={() => handlePageTransit("menu")}
            />

            {/* Modern Plating & Catering Gallery with zoom-in effects (Preview) */}
            <Gallery
              isPreview={true}
              onViewFull={() => handlePageTransit("gallery")}
            />

            {/* Client Feedback section (Preview) */}
            <Testimonials
              isPreview={true}
              onViewFull={() => handlePageTransit("testimonials")}
            />

            {/* Interactive Booking form connected to WhatsApp (Preview / CTA banner) */}
            <OrderForm
              selectedMenu={selectedMenu}
              selectedPax={selectedPax}
              selectedOptionsRecap={selectedOptionsRecap}
              selectedNotes={selectedNotes}
              onResetSelection={handleResetSelection}
              isPreview={true}
              onViewFull={() => handlePageTransit("order")}
            />
          </main>
        )}

        {currentPage === "menu" && (
          <main className="pt-24 bg-[#FDFBF7]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
              <div className="text-xs font-sans text-stone-500 flex items-center space-x-2">
                <button
                  onClick={() => handlePageTransit("home")}
                  className="hover:text-amber-800 transition-colors cursor-pointer"
                >
                  Beranda
                </button>
                <span className="text-stone-400">&rsaquo;</span>
                <span className="text-amber-900 font-semibold font-sans">Menu Pilihan Nusantara</span>
              </div>
            </div>
            <InteractiveMenu isPreview={false} onSelectMenu={handleSelectMenu} />
          </main>
        )}

        {currentPage === "gallery" && (
          <main className="pt-24 bg-[#FDFBF7]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
              <div className="text-xs font-sans text-stone-500 flex items-center space-x-2">
                <button
                  onClick={() => handlePageTransit("home")}
                  className="hover:text-amber-800 transition-colors cursor-pointer"
                >
                  Beranda
                </button>
                <span className="text-stone-400">&rsaquo;</span>
                <span className="text-amber-900 font-semibold font-sans">Galeri Hidangan</span>
              </div>
            </div>
            <Gallery isPreview={false} />
          </main>
        )}

        {currentPage === "testimonials" && (
          <main className="pt-24 bg-[#F9F6F0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
              <div className="text-xs font-sans text-stone-500 flex items-center space-x-2">
                <button
                  onClick={() => handlePageTransit("home")}
                  className="hover:text-amber-800 transition-colors cursor-pointer"
                >
                  Beranda
                </button>
                <span className="text-stone-400">&rsaquo;</span>
                <span className="text-amber-900 font-semibold font-sans">Testimoni Pelanggan</span>
              </div>
            </div>
            <Testimonials isPreview={false} />
          </main>
        )}

        {currentPage === "order" && (
          <main className="pt-24 bg-[#FDFBF7]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
              <div className="text-xs font-sans text-stone-500 flex items-center space-x-2">
                <button
                  onClick={() => handlePageTransit("home")}
                  className="hover:text-amber-800 transition-colors cursor-pointer"
                >
                  Beranda
                </button>
                <span className="text-stone-400">&rsaquo;</span>
                <span className="text-amber-900 font-semibold font-sans">Hubungi & Pesan Online</span>
              </div>
            </div>
            <OrderForm
              selectedMenu={selectedMenu}
              selectedPax={selectedPax}
              selectedOptionsRecap={selectedOptionsRecap}
              selectedNotes={selectedNotes}
              onResetSelection={handleResetSelection}
              isPreview={false}
            />
          </main>
        )}
      </div>

      {/* Sophisticated site footer */}
      <Footer setCurrentPage={(p) => handlePageTransit(p as any)} />
    </div>
  );
}
