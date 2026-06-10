import { CateringType, MenuItem, Testimonial } from "./types";

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "p-supreme",
    name: "Prasmanan Royal Selaras",
    category: CateringType.PRASMANAN,
    pricePerPax: 85000,
    minOrder: 50,
    description: "Sajian prasmanan premium dengan cita rasa nusantara modern, disajikan dengan dekorasi meja buffet bunga segar yang elegan.",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800",
    features: [
      "Nasi Putih / Nasi Kuning / Nasi Jeruk",
      "Sop Kimlo / Sop Selaras",
      "Daging Sapi Lada Hitam / Rendang Minang",
      "Ayam Bakar Madu / Ayam Goreng Lengkuas",
      "Kakap Asam Manis / Udang Tempura",
      "Sambal Goreng Ati Kentang",
      "Es Buah Koktail / Pudding Coklat Sutra",
      "Air Mineral Cup & Es Teh Manis",
      "Set Peralatan Buffet Mewah & Pelayanan Waiter"
    ],
    customizableSideOptions: [
      {
        categoryName: "Nasi Utama",
        choices: ["Nasi Putih Premium", "Nasi Pandan Wangi", "Nasi Jeruk Purut", "Nasi Kuning Harum"],
        maxSelect: 1
      },
      {
        categoryName: "Pilihan Daging",
        choices: ["Beef Teriyaki", "Daging Lada Hitam", "Rendang Daging Sapi", "Empal Gentong"],
        maxSelect: 1
      },
      {
        categoryName: "Pilihan Ayam",
        choices: ["Ayam Bakar Madu", "Ayam Cabe Ijo", "Ayam Kuluyuk Asam Manis", "Ayam Goreng Mentega"],
        maxSelect: 1
      }
    ]
  },
  {
    id: "p-signature",
    name: "Prasmanan Selaras Traditional",
    category: CateringType.PRASMANAN,
    pricePerPax: 65000,
    minOrder: 50,
    description: "Paket prasmanan otentik tradisi keluarga Indonesia. Pilihan sempurna untuk syukuran, lamaran, dan reuni keluarga hangat.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
    features: [
      "Nasi Putih Gurih / Nasi Liwet",
      "Sayur Lodeh / Sop Ayam Jamur",
      "Ayam Goreng Kalasan / Semur Ayam",
      "Sambal Goreng Kentang Krecek",
      "Oseng Daun Pepaya Jepang & Teri",
      "Kerupuk Udang",
      "Es Dawet Kenyal / Irisan Buah Segar",
      "Air Mineral Cup",
      "Set Peralatan Buffet & Pelayanan Standar"
    ],
    customizableSideOptions: [
      {
        categoryName: "Pilihan Sayur",
        choices: ["Sop Pengantin", "Sayur Asem Jakarta", "Sop Bakso Sosis", "Tumis Sawi Bakso"],
        maxSelect: 1
      },
      {
        categoryName: "Pilihan Lauk Utama",
        choices: ["Ayam Goreng Kremes", "Ayam Bakar Taliwang", "Rendang Jawa", "Daging Balado"],
        maxSelect: 1
      }
    ]
  },
  {
    id: "rb-premium",
    name: "Rice Box Premium Selaras",
    category: CateringType.RICE_BOX,
    pricePerPax: 35000,
    minOrder: 20,
    description: "Kotak makan siang premium yang dikemas higienis dengan sekat elegan. Sangat ideal untuk seminar, meeting, dan corporate event.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800",
    features: [
      "Nasi Pandan / Nasi Liwet",
      "Lauk Utama: Empal Suwir / Ayam Krispi Saus Telur Asin",
      "Lauk Pendamping: Sate Lilit Bali / Bakwan Jagung",
      "Sayur: Capcay Cah Jamur / Tumis Buncis Ebi",
      "Sambal Korek Korek / Sambal Terasi Madu",
      "Kerupuk & Sendok Premium Tissue Set",
      "Free Custom Sticker Logo Perusahaan"
    ],
    customizableSideOptions: [
      {
        categoryName: "Nasi",
        choices: ["Nasi Putih Pandan Wangi", "Nasi Uduk Gurih", "Nasi Liwet Sunda"],
        maxSelect: 1
      },
      {
        categoryName: "Lauk Utama",
        choices: ["Ayam Krispi Telur Asin", "Daging Sapi Cuciwis", "Ayam Bakar Kecap", "Empal Serundeng"],
        maxSelect: 1
      },
      {
        categoryName: "Pilihan Sambal",
        choices: ["Sambal Bajak Jawa", "Sambal Embe Bali", "Sambal Ijo Padang"],
        maxSelect: 1
      }
    ]
  },
  {
    id: "rb-hemat",
    name: "Rice Box Nusantara Bento",
    category: CateringType.RICE_BOX,
    pricePerPax: 25000,
    minOrder: 25,
    description: "Sajian kotak nusantara lezat, hemat, dan praktis. Menghadirkan cita rasa rumahan terbaik dengan porsi yang mengenyangkan.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800",
    features: [
      "Nasi Putih Pulen",
      "Ayam Goreng Lengkuas / Rica-rica",
      "Mie Goreng Ulang Tahun / Bihun Cah Sayur",
      "Tempe Orek Manis Garing",
      "Sambal Tomat Segar",
      "Lalapan Segar / Acar Kuning",
      "Sendok & Tissue Set"
    ],
    customizableSideOptions: [
      {
        categoryName: "Gaya Ayam",
        choices: ["Ayam Goreng Serundeng", "Ayam Rica-Rica Kemangi", "Ayam Semur Manis"],
        maxSelect: 1
      }
    ]
  },
  {
    id: "t-agung",
    name: "Nasi Tumpeng Agung Selaras",
    category: CateringType.TUMPENG,
    pricePerPax: 650000, // Fixed price for large portion (usually fits 10-15 pax)
    minOrder: 1,
    description: "Mahakarya tumpeng kuning berbentuk kerucut tradisional yang dihiasi dengan ukiran sayur artistik. Sangat luhur untuk peresmian, ulang tahun, dan hajatan agung.",
    image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=800",
    features: [
      "Satu Kerucut Tumpeng Kuning Gurih (Porsi 15-20 Orang)",
      "Ayam Bakar Madu utuh / potongan",
      "Sambal Goreng Ati Ampela Kentang Cabe",
      "Perkedel Kentang Garing",
      "Mie Goreng Campur Bakso",
      "Telor Dadar Rawis Tipis",
      "Urap Sayur Bumbu Kelapa Sangrai",
      "Hiasan Ukiran Wortel, Lobak, & Daun Pisang Cantik",
      "Tampah Bambu Tradisional Eksklusif"
    ],
    customizableSideOptions: [
      {
        categoryName: "Bentuk Tumpeng",
        choices: ["Kerucut Klasik", "Undak Susun (Megah)", "Karakter Cinta / Persegi"],
        maxSelect: 1
      },
      {
        categoryName: "Olahan Ayam",
        choices: ["Ayam Bakar Kecap Selaras", "Ayam Goreng Kuning Kremes", "Ayam Ingkung Tradisional"],
        maxSelect: 1
      }
    ]
  },
  {
    id: "t-mini",
    name: "Tumpeng Mini Selaras (Personal)",
    category: CateringType.TUMPENG,
    pricePerPax: 38000,
    minOrder: 15,
    description: "Sajian tumpeng kuning mini porsi personal yang imut dan dikemas dengan mika transparan eksklusif. Tamu Anda akan terkesima dengan visualnya.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=800",
    features: [
      "Nasi Kuning Mini Personal",
      "Ayam Suwir Pedas / Manis",
      "Perkedel Kentang / Kentang Mustofa",
      "Telor Puyuh Balado / Telor Dadar Iris",
      "Lalapan Timun & Kemangi",
      "Sambal Terasi Istimewa",
      "Mika Tabung Transparan dengan Pita & Sendok Kuning mewah"
    ],
    customizableSideOptions: [
      {
        categoryName: "Tipe Lauk",
        choices: ["Ayam Suwir Bali", "Daging Sapi Serundeng", "Ayam Bumbu Rujak"],
        maxSelect: 1
      }
    ]
  },
  {
    id: "sb-corporate",
    name: "Snack Box Executive",
    category: CateringType.SNACK_BOX,
    pricePerPax: 18000,
    minOrder: 25,
    description: "Kombinasi kue basah tradisional premium dan kudapan barat modern, dikemas dengan kotak artistik craft ramah lingkungan.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800",
    features: [
      "Risol Mayo Smoked Beef & Cheese",
      "Kue Sus Vanilla Vla Rhum (Non-Alkohol)",
      "Lemper Ayam Wangi Daun Pisang",
      "Fruit Piy Premium (Pie buah segar berkilau)",
      "Teh Kotak / Air Mineral 330ml",
      "Tisu Higienis & Permen Mint"
    ],
    customizableSideOptions: [
      {
        categoryName: "Pilihan Asin",
        choices: ["Risol Smoked Beef", "Pastel Telur Spesial", "Kroket Kentang Sapi"],
        maxSelect: 1
      },
      {
        categoryName: "Pilihan Manis",
        choices: ["Sus Premium Vanilla", "Kue Lumpur Kentang", "Brownies Bites Almond"],
        maxSelect: 1
      }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "testi-1",
    name: "Arindita Kirana",
    role: "Corporate Secretary - PT Maju Berjaya",
    rating: 5,
    message: "Memesan 200 Rice Box Premium untuk rapat direksi tahunan. Rasanya sangat lezat, masakan bersih, pengiriman tepat waktu, dan kemasannya sangat profesional. Stiker custom logo perusahaan kami sangat disukai direktur!",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    eventType: "Rapat Perusahaan"
  },
  {
    id: "testi-2",
    name: "Bagas Setiadi",
    role: "Groom (Pengantin Pria)",
    rating: 5,
    message: "Terima kasih Selaras Catering atas support luar biasa di hari pernikahan kami. Prasmanan Royal Selaras sangat dipuji seluruh tamu. Daging lada hitamnya empuk sekali, dan dekorasi mejanya luar biasa cantik menyatu dengan tema rustic kami.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    eventType: "Pernikahan (Wedding)"
  },
  {
    id: "testi-3",
    name: "Ibu Dian Sastro",
    role: "Ibu Rumah Tangga",
    rating: 5,
    message: "Pesan Tumpeng Agung untuk syukuran rumah baru kami. Tumpengnya rapi sekali, hiasan ukiran sayurnya sangat detail sampai sayang untuk dipotong. Rasa nasi kuningnya gurih meresap dan sate lilitnya mantap!",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
    eventType: "Syukuran Rumah Baru"
  }
];

export const GENERAL_INFO = {
  phone: "6281234567890", // Indon country code
  phoneReadable: "0812-3456-7890",
  email: "halo@selarascatering.com",
  instagram: "@selarascatering",
  facebook: "Selaras Catering Nusantara",
  address: "Jl. Senopati No. 45, Kebayoran Baru, Jakarta Selatan, 12190",
  workingHours: "Setiap Hari: 07:00 - 21:00",
  bankTransfer: {
    bca: { account: "8123-456-789", holder: "PT Selaras Kuliner Nusantara" },
    mandiri: { account: "102-00-1234567-8", holder: "PT Selaras Kuliner Nusantara" }
  }
};
