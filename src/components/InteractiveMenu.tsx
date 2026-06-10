import React, { useState } from "react";
import { Plus, Minus, Info, Check, Sparkles, Filter, ShoppingBag } from "lucide-react";
import { MENU_ITEMS } from "../data";
import { CateringType, MenuItem } from "../types";

interface InteractiveMenuProps {
  onSelectMenu: (menu: MenuItem, pax: number, selectedOptions: { [category: string]: string[] }, extraNotes: string) => void;
  isPreview?: boolean;
  onViewFull?: () => void;
}

export default function InteractiveMenu({ onSelectMenu, isPreview = false, onViewFull }: InteractiveMenuProps) {
  const [selectedCategory, setSelectedCategory] = useState<CateringType | "All">("All");
  const [activeCustomizerId, setActiveCustomizerId] = useState<string | null>(null);

  // States for the active customizer
  const [customPax, setCustomPax] = useState<number>(30);
  const [customOptions, setCustomOptions] = useState<{ [category: string]: string[] }>({});
  const [customNotes, setCustomNotes] = useState<string>("");

  const filteredMenu = selectedCategory === "All"
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === selectedCategory);

  const displayMenu = isPreview ? MENU_ITEMS.slice(0, 3) : filteredMenu;

  const startCustomizing = (item: MenuItem) => {
    setActiveCustomizerId(item.id);
    setCustomPax(item.minOrder > 1 ? Math.max(item.minOrder, 30) : 1);
    
    // Set default selected options (first choice of each customizable category)
    const defaults: { [category: string]: string[] } = {};
    if (item.customizableSideOptions) {
      item.customizableSideOptions.forEach(opt => {
        if (opt.choices && opt.choices.length > 0) {
          defaults[opt.categoryName] = [opt.choices[0]];
        }
      });
    }
    setCustomOptions(defaults);
    setCustomNotes("");
  };

  const handleOptionChange = (category: string, choice: string) => {
    setCustomOptions(prev => ({
      ...prev,
      [category]: [choice] // Supports single select
    }));
  };

  const handlePaxChange = (item: MenuItem, value: number) => {
    const rawValue = isNaN(value) ? item.minOrder : value;
    setCustomPax(Math.max(item.minOrder, rawValue));
  };

  const submitCustomization = (item: MenuItem) => {
    onSelectMenu(item, customPax, customOptions, customNotes);
    setActiveCustomizerId(null);
    
    // Smooth scroll to the order form
    const element = document.getElementById("order");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  // Format currency helpers
  const formatIDR = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <section id="menu" className="py-20 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#1B4D3E] font-extrabold block mb-3">
            PILIHAN KULINER TERBAIK
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#1F2421] tracking-tight mb-4">
            Menu Katering Selaras Nusantara
          </h2>
          <p className="text-stone-500 font-sans text-xs sm:text-sm mt-3 leading-relaxed">
            Sistem kalkulator interaktif kami memudahkan Anda memilih tipe hidangan, menyesuaikan porsi, dan menentukan lauk pendamping sesuai selera unik Anda.
          </p>
        </div>

        {/* Category Filters */}
        {!isPreview && (
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            <button
              onClick={() => { setSelectedCategory("All"); setActiveCustomizerId(null); }}
              className={`px-5 py-2.5 rounded-full font-sans text-sm font-medium transition-all cursor-pointer ${
                selectedCategory === "All"
                  ? "bg-[#1F2421] text-[#FDFBF7] shadow-md"
                  : "bg-stone-100 text-stone-700 hover:bg-stone-200"
              }`}
            >
              Semua Menu
            </button>
            {Object.values(CateringType).map((cat) => (
              <button
                key={cat}
                onClick={() => { setSelectedCategory(cat); setActiveCustomizerId(null); }}
                className={`px-5 py-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#1B4D3E] text-[#FAFCFB] shadow-md animate-fade-in"
                    : "bg-[#EAF3EE]/60 text-stone-700 hover:bg-[#EAF3EE] border border-[#CEE4D5]/35"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Main Menu Grid / Customizer Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Menu Items Grid */}
          <div className={`${activeCustomizerId ? "lg:col-span-7" : "lg:col-span-12"} grid grid-cols-1 md:grid-cols-2 ${isPreview ? "lg:grid-cols-3" : ""} gap-8 transition-all duration-300`}>
            {displayMenu.map((item) => {
              const isCustomizingThis = activeCustomizerId === item.id;
              return (
                <div
                  key={item.id}
                  className={`group bg-white rounded-3xl overflow-hidden border transition-all duration-300 relative ${
                    isCustomizingThis
                      ? "border-[#1B4D3E] ring-4 ring-[#1B4D3E]/10 shadow-md"
                      : "border-[#CEE4D5]/35 hover:border-[#1B4D3E]/40 shadow-sm hover:shadow-md"
                   }`}
                >
                  {/* Photo with exact framing and hover zooming */}
                  <div className="relative h-56 overflow-hidden bg-[#FAFCFB] p-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.03] rounded-2xl"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Floating clean uppercase price overlay with line details */}
                    <div className="absolute top-4 right-4 bg-[#1F2421] text-[#FAFCFB] px-3.5 py-2 rounded-lg text-[10px] font-mono font-bold tracking-widest uppercase shadow-md pointer-events-none">
                      {formatIDR(item.pricePerPax)}
                      <span className="text-[8px] text-stone-400 font-normal block tracking-tight -mt-0.5">
                        {item.id === "t-agung" ? "per Tampah" : "per Pax"}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 bg-[#EAF3EE] px-2.5 py-1 rounded-md text-[9px] font-mono tracking-widest text-[#1B4D3E] font-bold uppercase border border-[#CEE4D5]/40 pointer-events-none">
                      {item.category}
                    </div>
                  </div>

                  {/* Body Details - Highly typographic and clean */}
                  <div className="p-6">
                    <h3 className="text-lg font-serif font-black text-[#1F2421] mb-2 group-hover:text-[#1B4D3E] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-stone-550 leading-relaxed font-sans mb-5 min-h-[44px]">
                      {item.description}
                    </p>

                    {/* Features checklist (first 3 preview) with minimal lines */}
                    <div className="space-y-2 mb-6 border-t border-stone-100 pt-4">
                      <span className="text-[9px] uppercase font-mono font-bold text-stone-400 tracking-[0.18em] block">HIDANGAN TERMASUK:</span>
                      <ul className="text-xs text-stone-605 space-y-1.5 font-sans">
                        {item.features.slice(0, 3).map((feat, idx) => (
                          <li key={idx} className="flex items-center space-x-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#1B4D3E] shrink-0" />
                            <span className="truncate text-[11px] text-stone-700 font-mono tracking-wide">{feat}</span>
                          </li>
                        ))}
                        {item.features.length > 3 && (
                          <li className="text-[10px] text-[#1B4D3E] font-bold uppercase tracking-wider font-mono pl-3.5 mt-1">
                            + {item.features.length - 3} Hidangan Lainnya
                          </li>
                        )}
                      </ul>
                    </div>

                    {/* Minimum order info banner */}
                    <div className="flex items-center justify-between border-t border-stone-100 pt-4 mb-5">
                      <div className="flex items-center space-x-1.5 text-stone-500 text-[10px]">
                        <Info className="h-3.5 w-3.5 text-stone-400 shrink-0" />
                        <span className="font-mono tracking-wide">Min. Pemesanan:</span>
                      </div>
                      <span className="text-[10px] font-mono font-bold text-[#1B4D3E] bg-[#EAF3EE] px-2 py-0.5 rounded border border-[#CEE4D5]/35">
                        {item.minOrder} {item.id === "t-agung" ? "Unit" : "Pax"}
                      </span>
                    </div>

                    {/* Button selector with elegant uppercase look */}
                    <button
                      onClick={() => isPreview && onViewFull ? onViewFull() : startCustomizing(item)}
                      className={`w-full py-3.5 rounded-xl font-mono text-[10px] font-bold tracking-widest uppercase cursor-pointer transition-all duration-200 text-center flex items-center justify-center space-x-2 ${
                        isCustomizingThis
                          ? "bg-[#1B4D3E] text-white shadow-inner"
                          : "bg-[#1F2421] hover:bg-[#2C332E] text-[#FAFCFB] shadow-sm hover:shadow-md"
                      }`}
                    >
                      <ShoppingBag className="h-4 w-4 shrink-[#0]" />
                      <span>{isCustomizingThis ? "SEDANG DIKONFIGURASI" : "PILIH & SESUAIKAN"}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Calculator / Customizer Drawer Panel */}
          {activeCustomizerId && (() => {
            const activeItem = MENU_ITEMS.find(item => item.id === activeCustomizerId);
            if (!activeItem) return null;

            const isTumpengPor = activeItem.id === "t-agung";
            const subtotal = activeItem.pricePerPax * customPax;

            return (
              <div className="lg:col-span-5 bg-white border-2 border-[#1B4D3E] rounded-3xl shadow-xl overflow-hidden sticky top-28 transition-all duration-300">
                
                {/* Header Customizer */}
                <div className="bg-[#EAF3EE] px-6 py-5 border-b border-[#CEE4D5]/35 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#1B4D3E] block">KALKULATOR PRESTASI</span>
                    <h3 className="font-serif font-black text-lg text-[#1F2421]">Kustomisasi Pesanan</h3>
                  </div>
                  <div className="bg-[#1B4D3E] text-white text-[10px] uppercase font-mono tracking-wider font-extrabold px-2.5 py-1 rounded font-semibold">
                    {activeItem.category}
                  </div>
                </div>

                <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
                  
                  {/* Selected Menu Details */}
                  <div className="flex items-center space-x-3 pb-4 border-b border-stone-100">
                    <img
                      src={activeItem.image}
                      alt={activeItem.name}
                      className="w-16 h-16 object-cover rounded-lg"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-serif font-bold text-stone-900 text-sm leading-tight">{activeItem.name}</h4>
                      <p className="text-xs text-[#1B4D3E] font-bold">{formatIDR(activeItem.pricePerPax)} / {isTumpengPor ? "Tampah" : "Pax"}</p>
                    </div>
                  </div>

                  {/* PORTION SELECTOR (PAX) */}
                  <div>
                    <label className="block text-xs font-bold text-[#1F2421] uppercase tracking-wider mb-2 font-sans">
                      Tentukan Jumlah {isTumpengPor ? "Tumpeng (Unit)" : "Porsi (Pax)"}:
                    </label>
                    
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center border border-stone-300 rounded-lg overflow-hidden bg-[#FDFBF7]">
                        <button
                          type="button"
                          onClick={() => setCustomPax(prev => Math.max(activeItem.minOrder, prev - (isTumpengPor ? 1 : 5)))}
                          className="px-3.5 py-2 hover:bg-stone-100 transition-colors cursor-pointer text-stone-700"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <input
                          type="number"
                          className="w-16 text-center text-sm font-semibold text-[#1F2421] focus:outline-none py-1.5 focus:ring-0 bg-transparent"
                          value={customPax}
                          onChange={(e) => handlePaxChange(activeItem, parseInt(e.target.value))}
                          min={activeItem.minOrder}
                        />
                        <button
                          type="button"
                          onClick={() => setCustomPax(prev => prev + (isTumpengPor ? 1 : 5))}
                          className="px-3.5 py-2 hover:bg-stone-100 transition-colors cursor-pointer text-stone-700"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <span className="text-xs text-stone-500">
                        {isTumpengPor 
                          ? "(Min. 1 Unit)" 
                          : `(Batasan Minimal: ${activeItem.minOrder} Pax)`}
                      </span>
                    </div>

                    {customPax < activeItem.minOrder && (
                      <p className="text-red-600 text-[11px] mt-1.5 font-medium">
                        * Porsi minimal untuk menu ini adalah {activeItem.minOrder} {isTumpengPor ? "Unit" : "Pax"}.
                      </p>
                    )}
                  </div>

                  {/* CUSTOMIZABLE SELECTION SIDES */}
                  {activeItem.customizableSideOptions && activeItem.customizableSideOptions.map((optGroup) => (
                    <div key={optGroup.categoryName} className="space-y-2">
                      <label className="block text-xs font-bold text-[#1F2421] uppercase tracking-wider font-sans">
                        Pilih {optGroup.categoryName}:
                      </label>
                      <div className="grid grid-cols-1 gap-2">
                        {optGroup.choices.map((choice) => {
                          const isSelected = customOptions[optGroup.categoryName]?.includes(choice);
                          return (
                            <button
                              key={choice}
                              type="button"
                              onClick={() => handleOptionChange(optGroup.categoryName, choice)}
                              className={`flex items-center justify-between p-3 rounded-xl border text-left text-xs font-medium font-sans cursor-pointer transition-all ${
                                isSelected
                                  ? "border-[#1B4D3E] bg-[#EAF3EE]/40 text-[#1B4D3E] font-bold"
                                  : "border-stone-200 text-stone-600 hover:bg-[#EAF3EE]/10"
                              }`}
                            >
                              <span>{choice}</span>
                              {isSelected ? (
                                <div className="h-4 w-4 rounded-full bg-[#1B4D3E] text-white flex items-center justify-center">
                                  <Check className="h-3 w-3 stroke-[3]" />
                                </div>
                              ) : (
                                <div className="h-4 w-4 rounded-full border border-stone-300" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  {/* CHOSEN COMPONENT RECAP */}
                  <div className="bg-stone-50 p-4 rounded-xl space-y-2 border border-stone-100">
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">HIDANGAN YANG TERMASUK:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeItem.features.slice(0, 5).map((feat, idx) => (
                        <span key={idx} className="bg-stone-200/50 text-stone-700 text-[10px] px-2 py-1 rounded">
                          {feat}
                        </span>
                      ))}
                      {activeItem.features.length > 5 && (
                        <span className="bg-[#EAF3EE] text-[#1B4D3E] text-[10px] px-2 py-1 rounded font-bold uppercase tracking-wider">
                          + {activeItem.features.length - 5} Menu lainnya
                        </span>
                      )}
                    </div>
                  </div>

                  {/* EXTRA NOTES FILE */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#1F2421] uppercase tracking-wider font-sans">
                      Catatan atau Request Khusus:
                    </label>
                    <textarea
                      value={customNotes}
                      onChange={(e) => setCustomNotes(e.target.value)}
                      placeholder="Cth: Kurangi kadar pedas, kirim jam 10 pagi, tanpa tambahan MSG."
                      className="w-full text-xs p-3 border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1B4D3E] focus:border-[#1B4D3E] bg-[#FAFCFB]"
                      rows={2}
                    />
                  </div>

                </div>

                {/* Subtotal & Action buttons */}
                <div className="p-6 bg-stone-50 border-t border-stone-200/80 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-stone-500 block">Estimasi Total ({customPax} {isTumpengPor ? "Unit" : "Pax"})</span>
                      <span className="text-xl font-serif font-black text-[#1F2421]">{formatIDR(subtotal)}</span>
                    </div>
                    <div className="text-right text-[11px] text-stone-500 font-medium">
                      * Sudah termasuk kelengkapan makan standard
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveCustomizerId(null)}
                      className="py-3 border border-stone-300 rounded-xl text-center text-xs text-stone-600 font-semibold hover:bg-stone-100 cursor-pointer transition-all"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      onClick={() => submitCustomization(activeItem)}
                      className="py-3 bg-[#1B4D3E] hover:bg-[#123329] text-white rounded-xl text-center text-xs font-bold shadow-md hover:shadow-lg cursor-pointer transition-all flex items-center justify-center space-x-1.5"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Selesaikan & Pesan</span>
                    </button>
                  </div>
                </div>

              </div>
            );
          })()}

        </div>

        {isPreview && onViewFull && (
          <div className="flex justify-center mt-12 pb-4">
            <button
              onClick={onViewFull}
              className="px-8 py-3.5 bg-[#1B4D3E] hover:bg-[#123329] text-[#FAFCFB] rounded-full text-center text-xs font-mono font-bold tracking-widest uppercase shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex items-center space-x-2"
            >
              <span>Buka Semua Menu & Kustomisasi</span>
              <span>&rarr;</span>
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
