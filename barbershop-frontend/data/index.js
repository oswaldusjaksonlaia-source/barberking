export const siteConfig = {
  name: "OSWAL BARBERSHOP",
  tagline: "The Art of the Perfect Cut",
  phone: "+62 812-3456-7890",
  email: "hello@oswalbarbershop.id",
  address: "Jl. Kemang Raya No. 88, Jakarta Selatan",
  instagram: "@oswalbarbershop",
  openHours: "Selasa – Minggu, 09.00 – 21.00 WIB",
  year: "2024",
};

export const services = [
  { id: 1, name: "Classic Cut", slug: "classic-cut", price: 85000, duration: 45, description: "Potongan rambut klasik dengan teknik gunting presisi.", category: "haircut", popular: true },
  { id: 2, name: "Skin Fade", slug: "skin-fade", price: 100000, duration: 60, description: "Teknik fade modern dari kulit hingga panjang yang diinginkan.", category: "haircut", popular: true },
  { id: 3, name: "Beard Sculpt", slug: "beard-sculpt", price: 75000, duration: 30, description: "Pembentukan dan perawatan jenggot dengan pisau cukur tradisional.", category: "beard", popular: false },
  { id: 4, name: "Royal Shave", slug: "royal-shave", price: 120000, duration: 45, description: "Pengalaman cukur tradisional dengan pisau lurus dan hot towel.", category: "beard", popular: true },
  { id: 5, name: "Hair Color", slug: "hair-color", price: 200000, duration: 90, description: "Pewarnaan rambut dengan produk premium bebas amonia.", category: "color", popular: false },
  { id: 6, name: "Head Spa", slug: "head-spa", price: 150000, duration: 60, description: "Perawatan kulit kepala mendalam dengan serum nutrisi.", category: "treatment", popular: false },
  { id: 7, name: "Cut + Beard", slug: "cut-beard", price: 145000, duration: 75, description: "Paket lengkap potong rambut dan perawatan jenggot.", category: "package", popular: true },
  { id: 8, name: "Full Grooming", slug: "full-grooming", price: 300000, duration: 120, description: "Paket premium: potong, jenggot, color highlight, dan head spa.", category: "package", popular: false },
];

export const barbers = [
  { id: 1, name: "Walld", slug: "rizky-pratama", role: "Master Barber", experience: "8 tahun", specialty: ["Skin Fade", "Classic Cut"], bio: "Rizky memulai karir barbering di Bandung sebelum pindah ke Jakarta.", rating: 4.9, reviewCount: 312, available: true, image: "https://randomuser.me/api/portraits/men/32.jpg" },
  { id: 2, name: "Kang Mael", slug: "dimas-saputra", role: "Senior Barber", experience: "5 tahun", specialty: ["Royal Shave", "Classic Cut"], bio: "Spesialis traditional shaving dan perawatan kulit kepala.", rating: 4.8, reviewCount: 198, available: true, image: "https://randomuser.me/api/portraits/men/45.jpg" },
  { id: 3, name: "Bang Dame", slug: "fajar-nugroho", role: "Barber & Colorist", experience: "6 tahun", specialty: ["Hair Color", "Skin Fade"], bio: "Fajar adalah seniman warna yang juga ahli fade.", rating: 4.7, reviewCount: 245, available: false, image: "https://randomuser.me/api/portraits/men/67.jpg" },
  { id: 4, name: "Pak Rambe", slug: "arief-wicaksono", role: "Junior Barber", experience: "2 tahun", specialty: ["Classic Cut", "Beard Sculpt"], bio: "Wajah baru dengan semangat yang besar.", rating: 4.6, reviewCount: 87, available: true, image: "https://randomuser.me/api/portraits/men/23.jpg" },
];

export const timeSlots = [
  "09:00","09:30","10:00","10:30","11:00","11:30",
  "13:00","13:30","14:00","14:30","15:00","15:30",
  "16:00","16:30","17:00","17:30","18:00","18:30",
  "19:00","19:30","20:00","20:30",
];

export const testimonials = [
  { id: 1, name: "Budi Santoso", role: "Software Engineer", avatar: "https://randomuser.me/api/portraits/men/11.jpg", rating: 5, comment: "Skin fade terbaik yang pernah saya rasakan di Jakarta. Rizky benar-benar paham apa yang saya mau.", service: "Skin Fade", barber: "Rizky Pratama", date: "April 2026" },
  { id: 2, name: "Hendra Wijaya", role: "Creative Director", avatar: "https://randomuser.me/api/portraits/men/28.jpg", rating: 5, comment: "Royal Shave di sini adalah pengalaman yang tidak akan terlupakan. Worth every penny.", service: "Royal Shave", barber: "Dimas Saputra", date: "Maret 2026" },
  { id: 3, name: "Aldi Rahman", role: "Entrepreneur", avatar: "https://randomuser.me/api/portraits/men/35.jpg", rating: 5, comment: "Warna rambut saya hasilnya natural banget. Fajar memang ahlinya!", service: "Hair Color", barber: "Fajar Nugroho", date: "April 2026" },
];

export const galleryImages = [
  { id: 1, src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800", alt: "Classic haircut", category: "haircut", caption: "Presisi adalah segalanya" },
  { id: 2, src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800", alt: "Skin fade", category: "haircut", caption: "Skin fade yang sempurna" },
  { id: 3, src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800", alt: "Traditional shaving", category: "shave", caption: "Ritual cukur tradisional" },
  { id: 4, src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800", alt: "Beard sculpting", category: "beard", caption: "Seni membentuk jenggot" },
  { id: 5, src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800", alt: "Hair coloring", category: "color", caption: "Keahlian pewarnaan" },
  { id: 6, src: "https://images.unsplash.com/photo-1593702295094-f8d06b5c86e0?w=800", alt: "Barbershop", category: "interior", caption: "Suasana yang sempurna" },
];

export const faqs = [
  { id: 1, question: "Apakah saya bisa datang tanpa booking?", answer: "Kami menerima walk-in jika slot tersedia, namun sangat disarankan untuk booking terlebih dahulu." },
  { id: 2, question: "Berapa lama saya harus datang sebelum jadwal?", answer: "Datang 5–10 menit sebelum jadwal sudah cukup." },
  { id: 3, question: "Apakah ada biaya pembatalan?", answer: "Pembatalan gratis hingga 2 jam sebelum jadwal." },
  { id: 4, question: "Metode pembayaran apa yang diterima?", answer: "Kami menerima tunai, transfer bank, dan semua e-wallet populer (GoPay, OVO, DANA, QRIS)." },
];

export const stats = [
  { label: "Tahun Berdiri", value: "2018", suffix: "" },
  { label: "Pelanggan Puas", value: "5000", suffix: "+" },
  { label: "Barber Ahli", value: "4", suffix: "" },
  { label: "Rating Rata-rata", value: "4.8", suffix: "★" },
];

export const marqueeText = [
  "PRECISION CUTS","PREMIUM GROOMING","SINCE 2018",
  "JAKARTA'S FINEST","MASTER BARBERS","ELEVATE YOUR LOOK",
];
