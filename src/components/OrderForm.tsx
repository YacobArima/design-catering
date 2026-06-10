import React, { useState, useEffect } from "react";
import { Send, FileText, Phone, MapPin, Calendar, Clock, ShoppingCart, Sparkles, CheckCircle2, RotateCcw } from "lucide-react";
import { GENERAL_INFO, MENU_ITEMS } from "../data";
import { MenuItem, CustomerDetails } from "../types";

interface OrderFormProps {
  selectedMenu: MenuItem | null;
  selectedPax: number;
  selectedOptionsRecap: { [category: string]: string[] };
  selectedNotes: string;
  onResetSelection: () => void;
  isPreview?: boolean;
  onViewFull?: () => void;
}

export default function OrderForm({
  selectedMenu,
  selectedPax,
  selectedOptionsRecap,
  selectedNotes,
  onResetSelection,
  isPreview = false,
  onViewFull
}: OrderFormProps) {
  const [details, setDetails] = useState<CustomerDetails>({
    name: "",
    phone: "",
    email: "",
    eventDate: "",
    eventTime: "",
    address: "",
    notes: ""
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Sync internal notes with customized extra notes from menu selector
  useEffect(() => {
    if (selectedNotes) {
      setDetails(prev => ({ ...prev, notes: selectedNotes }));
    }
  }, [selectedNotes]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setDetails(prev => ({ ...prev, [name]: value }));
    setValidationError(null);
  };

  const calculateTotalPrice = () => {
    if (!selectedMenu) return 0;
    return selectedMenu.pricePerPax * selectedPax;
  };

  const getCustomizedOptionsString = () => {
    if (!selectedOptionsRecap) return "";
    return Object.entries(selectedOptionsRecap)
      .map(([cat, choices]) => `- ${cat}: ${choices.join(", ")}`)
      .join("\n");
  };

  const formatIDR = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const generateWhatsAppWebLink = () => {
    const formattedTotal = formatIDR(calculateTotalPrice());
    const dateFormatted = details.eventDate ? new Date(details.eventDate).toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    }) : "";

    let messageText = "";

    if (selectedMenu) {
      // With preselected catering package
      messageText = `Halo Selaras Catering, saya ingin melakukan pemesanan catering berikut:

*DETAIL PELANGGAN:*
👤 Nama: ${details.name}
📞 No. WhatsApp: ${details.phone}
✉️ Email: ${details.email || "-"}

*DETAIL ACARA / PENGIRIMAN:*
📅 Tanggal Acara: ${dateFormatted}
⏰ Waktu Kirim: ${details.eventTime} WIB
📍 Alamat Pengiriman: ${details.address}

*PESANAN KATERING:*
📦 Menu Utama: *${selectedMenu.name}* (${selectedMenu.category})
🍛 Jumlah Porsi: *${selectedPax} Pax / Unit*
💸 Harga Satuan: ${formatIDR(selectedMenu.pricePerPax)}
💰 Estimasi Total: *${formattedTotal}*

*KUSTOMISASI MENU:*
${getCustomizedOptionsString() || "- Tidak ada kustomisasi khusus -"}

📝 Catatan Tambahan: 
"${details.notes || "Tidak ada catatan khusus."}"

Mohon dibantu konfirmasi ketersediaan slot tanggal, invoice, serta instruksi pembayaran DP selanjutnya. Terima kasih!`;
    } else {
      // General inquiry without specific package
      messageText = `Halo Selaras Catering, saya ingin bertanya dan konsultasi mengenai layanan catering untuk acara saya:

*DETAIL CALON PELANGGAN:*
👤 Nama: ${details.name}
📞 No. WhatsApp: ${details.phone}
✉️ Email: ${details.email || "-"}

*DETAIL RENCANA ACARA:*
📅 Rencana Tanggal: ${dateFormatted}
📍 Alamat / Lokasi: ${details.address}
📝 Kebutuhan Acara: "${details.notes || "Belum ada catatan khusus."}"

Mohon hubungi saya kembali untuk konsultasi lebih lanjut. Terima kasih!`;
    }

    return `https://wa.me/${GENERAL_INFO.phone}?text=${encodeURIComponent(messageText)}`;
  };

  const handleFormValidation = (e: React.FormEvent) => {
    if (!details.name.trim()) {
      e.preventDefault();
      setValidationError("Nama lengkap wajib diisi.");
      return;
    }
    if (!details.phone.trim()) {
      e.preventDefault();
      setValidationError("Nomor telepon/WhatsApp wajib diisi.");
      return;
    }
    if (!details.eventDate) {
      e.preventDefault();
      setValidationError("Tanggal acara wajib ditentukan.");
      return;
    }
    if (!details.address.trim()) {
      e.preventDefault();
      setValidationError("Alamat lengkap pengiriman wajib diisi.");
      return;
    }

    // Set submitted state
    setFormSubmitted(true);
  };

  if (isPreview) {
    return (
      <section id="order" className="py-20 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1F2421] text-white rounded-3xl overflow-hidden shadow-xl border border-stone-800 relative py-16 px-8 sm:px-16 text-center max-w-4xl mx-auto">
            {/* Ambient subtle glow */}
            <div className="absolute -left-16 -top-16 w-32 h-32 bg-amber-800/20 rounded-full blur-2xl" />
            <div className="absolute -right-16 -bottom-16 w-32 h-32 bg-amber-800/10 rounded-full blur-2xl" />

            <span className="text-amber-450 text-amber-400 font-sans text-xs font-bold uppercase tracking-widest block mb-4">
              MUDAH & PRAKTIS
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black tracking-tight mb-4 max-w-2xl mx-auto leading-snug">
              Siap Memesan Hidangan Istimewa untuk Acara Anda?
            </h2>
            <p className="text-stone-300 font-sans text-xs sm:text-sm max-w-xl mx-auto mb-10 leading-relaxed">
              Pilih menu terbaik, kustomisasi lauk pendamping sesuai selera, dan hitung langsung porsi piring dengan kalkulator interaktif kami. Kirim pesanan instan via WhatsApp.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onViewFull}
                className="w-full sm:w-auto px-8 py-3.5 bg-[#1B4D3E] hover:bg-[#123329] text-white rounded-xl text-center text-xs font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex items-center justify-center space-x-2 font-sans"
              >
                <span>Mulai Pemesanan Online</span>
                <span>&rarr;</span>
              </button>
              <a
                href={`https://wa.me/${GENERAL_INFO.phone}?text=Halo%20Selaras%20Catering,%20saya%2520tertarik%2520ingin%2520tanya-tanya%2520mengenai%2520layanan%2520katering.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-xl text-center text-xs font-bold border border-stone-700/60 transition-all duration-200 cursor-pointer flex items-center justify-center space-x-1.5 font-sans"
              >
                <Phone className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>Hubungi CS via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="order" className="py-20 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#1B4D3E] font-extrabold block mb-3">
            FORM PEMESANAN ONLINE INSTAN
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#1F2421] tracking-tight mb-4">
            Konfirmasi Rencana & Sajian Anda
          </h2>
          <p className="text-[#595551] font-sans text-xs sm:text-sm leading-relaxed">
            Formulir pemesanan digital di bawah mengompilasi rincian porsi serta pilihan lauk pelengkap secara otomatis. Klik pengiriman untuk berdiskusi dengan Concierge kami di WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Order Summary & Package Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-stone-200/80 p-6 shadow-sm">
              <div className="flex items-center space-x-2 pb-4 border-b border-stone-100 mb-6">
                <ShoppingCart className="h-5 w-5 text-[#1B4D3E]" />
                <h3 className="font-serif font-black text-lg text-[#1F2421]">Rincian Keranjang</h3>
              </div>

              {selectedMenu ? (
                <div className="space-y-6">
                  {/* Menu Box */}
                  <div className="flex items-start space-x-4">
                    <img
                      src={selectedMenu.image}
                      alt={selectedMenu.name}
                      className="w-20 h-20 object-cover rounded-xl shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#1B4D3E] tracking-wider">
                        {selectedMenu.category}
                      </span>
                      <h4 className="font-serif font-bold text-sm text-stone-950 leading-tight">
                        {selectedMenu.name}
                      </h4>
                      <p className="text-xs text-stone-500 mt-1">
                        Porsi: <strong className="text-stone-850">{selectedPax} Pax</strong>
                      </p>
                      <p className="text-xs text-stone-500">
                        Harga: <strong className="text-stone-850">{formatIDR(selectedMenu.pricePerPax)} / Pax</strong>
                      </p>
                    </div>
                  </div>

                  {/* Options */}
                  {Object.keys(selectedOptionsRecap).length > 0 && (
                    <div className="p-4 bg-[#EAF3EE]/40 rounded-xl border border-[#CEE4D5]/30 text-xs">
                      <span className="font-bold text-[#1F2421] block mb-2">Kustomisasi Pilihan Lauk:</span>
                      <ul className="space-y-1.5 text-stone-700">
                        {Object.entries(selectedOptionsRecap).map(([cat, choices]) => (
                          <li key={cat} className="flex justify-between">
                            <span className="text-stone-500">{cat}:</span>
                            <span className="font-semibold text-stone-900">{choices.join(", ")}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Reset selection callback */}
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-stone-500">Ingin mengubah menu?</span>
                    <button
                      type="button"
                      onClick={onResetSelection}
                      className="text-[#1B4D3E] hover:text-[#123329] font-bold inline-flex items-center space-x-1 cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Kosongkan & Pilih Ulang</span>
                    </button>
                  </div>

                  {/* pricing total */}
                  <div className="pt-6 border-t border-stone-100 flex justify-between items-end">
                    <div>
                      <span className="text-xs text-stone-500 block">Total Pembayaran</span>
                      <span className="text-2xl font-serif font-black text-[#1F2421]">
                        {formatIDR(calculateTotalPrice())}
                      </span>
                    </div>
                    <span className="text-[10px] text-emerald-800 bg-emerald-50 px-2 py-1 rounded font-semibold border border-emerald-250/20">
                      Termasuk Pajak & Service
                    </span>
                  </div>
                </div>
              ) : (
                <div className="text-center py-10 px-4 space-y-4">
                  <div className="inline-flex h-12 w-12 rounded-full bg-stone-100 items-center justify-center text-stone-400">
                    <ShoppingCart className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-stone-800">Keranjang Masih Kosong</h4>
                    <p className="text-xs text-stone-500 mt-1 max-w-xs mx-auto">
                      Gunakan kalkulator interaktif di atas untuk memilih paket catering Anda, atau tetap isi form di samping untuk konsultasi umum.
                    </p>
                  </div>
                  <a
                    href="#menu"
                    className="inline-block text-xs font-bold text-[#1B4D3E] hover:text-[#123329]"
                  >
                    Buka Kalkulator Menu &rarr;
                  </a>
                </div>
              )}
            </div>

            {/* Informational Guidelines card */}
            <div className="bg-stone-50 rounded-3xl border border-stone-200/60 p-6 space-y-4">
              <h4 className="font-serif font-bold text-stone-900 text-sm flex items-center space-x-1.5">
                <CheckCircle2 className="h-4.5 w-4.5 text-[#1B4D3E]" />
                <span>Ketentuan Pemesanan</span>
              </h4>
              <ul className="text-xs text-stone-600 space-y-2 list-disc pl-4 leading-relaxed font-sans">
                <li>Pemesanan dianjurkan minimal <strong>H-3</strong> sebelum tanggal kegiatan diselenggarakan.</li>
                <li>Konfirmasi pemesanan resmi divalidasi setelah penyelesaian deposit uang muka (DP) sebesar <strong>30%</strong>.</li>
                <li>Kami menyediakan free test-food untuk pemesanan di atas 150 porsi ke lokasi kantor Anda.</li>
                <li>Gratis ongkos kirim untuk wilayah Jakarta Selatan (Kebayoran & Senopati) dengan minimum order Rp 1.500.000.</li>
              </ul>
            </div>
          </div>

          {/* Customer Details Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-stone-200/80 p-6 sm:p-8 shadow-sm">
            
            {formSubmitted ? (
              <div className="text-center py-12 space-y-6">
                <div className="inline-flex h-16 w-16 rounded-full bg-emerald-50 border border-emerald-100 items-center justify-center text-emerald-600">
                  <Send className="h-8 w-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif font-bold text-xl text-stone-900">Form Siap Dikirim!</h3>
                  <p className="text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
                    Kami telah menyusun rangkuman rincian acara dan pesanan Anda secara rapi. Silakan klik tombol hijau di bawah ini untuk meneruskan ke WhatsApp untuk penyelesaian jadwal.
                  </p>
                </div>

                <div className="bg-stone-50 p-4 rounded-xl max-w-md mx-auto text-left border text-xs text-stone-600 space-y-1.5 font-mono">
                  <p><strong>Nama:</strong> {details.name}</p>
                  <p><strong>Paket Menu:</strong> {selectedMenu ? selectedMenu.name : "Konsultasi Umum"}</p>
                  <p><strong>Rencana Tanggal:</strong> {details.eventDate}</p>
                  <p><strong>Total Estimasi:</strong> {selectedMenu ? formatIDR(calculateTotalPrice()) : "-"}</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="py-3 px-6 border border-stone-300 rounded-xl text-xs font-semibold hover:bg-stone-50 cursor-pointer"
                  >
                    Edit Data Form
                  </button>
                  <a
                    href={generateWhatsAppWebLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-8 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    <Phone className="h-4 w-4 fill-white text-white" />
                    <span>Kirim Instan via WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormValidation} className="space-y-5 text-left">
                
                {validationError && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-medium">
                    * {validationError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#1F2421] uppercase tracking-wider font-sans">
                      Nama Lengkap Anda: <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={details.name}
                      onChange={handleInputChange}
                      placeholder="Cth: Arindita Kirana"
                      className="w-full text-xs p-3.5 border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1B4D3E] focus:border-[#1B4D3E] bg-[#FAFCFB]"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#1F2421] uppercase tracking-wider font-sans">
                      Nomor WA / Telepon: <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={details.phone}
                      onChange={handleInputChange}
                      placeholder="Cth: 08123456789"
                      className="w-full text-xs p-3.5 border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1B4D3E] focus:border-[#1B4D3E] bg-[#FAFCFB]"
                    />
                  </div>

                </div>

                {/* Email field */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#1F2421] uppercase tracking-wider font-sans">
                    Alamat Email (Opsional):
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={details.email}
                    onChange={handleInputChange}
                    placeholder="Cth: nama@email.com"
                    className="w-full text-xs p-3.5 border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1B4D3E] focus:border-[#1B4D3E] bg-[#FAFCFB]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Event Date field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#1F2421] uppercase tracking-wider font-sans">
                      Tanggal Pelaksanaan: <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        name="eventDate"
                        value={details.eventDate}
                        onChange={handleInputChange}
                        className="w-full text-xs p-3.5 border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1B4D3E] focus:border-[#1B4D3E] bg-[#FAFCFB]"
                      />
                    </div>
                  </div>

                  {/* Event Time field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#1F2421] uppercase tracking-wider font-sans">
                      Waktu Pengantaran: <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="time"
                      name="eventTime"
                      value={details.eventTime}
                      onChange={handleInputChange}
                      className="w-full text-xs p-3.5 border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1B4D3E] focus:border-[#1B4D3E] bg-[#FAFCFB]"
                    />
                  </div>

                </div>

                {/* Shipping address field */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#1F2421] uppercase tracking-wider font-sans">
                    Alamat Lengkap Pengiriman Acara: <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="address"
                    value={details.address}
                    onChange={handleInputChange}
                    placeholder="Tuliskan detail jalan, perumahan/gedung, lantai, nomor rumah, kelurahan dan kecamatan secara spesifik..."
                    rows={3}
                    className="w-full text-xs p-3.5 border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1B4D3E] focus:border-[#1B4D3E] bg-[#FAFCFB]"
                  />
                </div>

                {/* Notes/Requests field */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#1F2421] uppercase tracking-wider font-sans">
                    Catatan Kebutuhan Tambahan / Pertanyaan:
                  </label>
                  <textarea
                    name="notes"
                    value={details.notes}
                    onChange={handleInputChange}
                    placeholder="Tuliskan jika ada kendala alergi, kebutuhan dekorasi meja, tema warna bunga, request test food, dsb."
                    rows={3}
                    className="w-full text-xs p-3.5 border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1B4D3E] focus:border-[#1B4D3E] bg-[#FAFCFB]"
                  />
                </div>

                {/* CTA Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#1F2421] hover:bg-[#2C332E] text-[#FDFBF7] font-semibold text-center rounded-xl text-xs tracking-wider uppercase transition-all duration-300 shadow hover:shadow-md cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <Sparkles className="h-4.5 w-4.5" />
                    <span>Lanjutkan Konfirmasi Pemesanan</span>
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
