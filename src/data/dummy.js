// ================================================================
//  DATA DUMMY — Sumber data terpusat untuk seluruh halaman
//  File ini dipanggil oleh berbagai halaman & komponen
// ================================================================

// ── LAYANAN / SERVICES ──────────────────────────────────────────
export const services = [
  {
    id: 1,
    name: "Classic Haircut",
    category: "Potong Rambut",
    description:
      "Potongan rambut klasik yang rapi dan timeless. Cocok untuk semua acara formal maupun santai.",
    price: 50000,
    priceLabel: "Rp 50.000",
    duration: "45 menit",
    icon: "✂️",
    popular: true,
  },
  {
    id: 2,
    name: "Skin Fade",
    category: "Potong Rambut",
    description:
      "Teknik fade modern dari kulit kepala yang gradasi sempurna. Tampilan segar dan stylish.",
    price: 75000,
    priceLabel: "Rp 75.000",
    duration: "60 menit",
    icon: "💈",
    popular: true,
  },
  {
    id: 3,
    name: "Pompadour",
    category: "Potong Rambut",
    description:
      "Gaya rambut ikonik dengan volume tinggi di bagian depan dan sisi yang rapi.",
    price: 80000,
    priceLabel: "Rp 80.000",
    duration: "60 menit",
    icon: "🎩",
    popular: false,
  },
  {
    id: 4,
    name: "Cukur Jenggot",
    category: "Cukur Jenggot",
    description:
      "Perawatan jenggot presisi dengan pisau cukur tradisional dan hot towel treatment.",
    price: 40000,
    priceLabel: "Rp 40.000",
    duration: "30 menit",
    icon: "🪒",
    popular: true,
  },
  {
    id: 5,
    name: "Shaping Jenggot",
    category: "Cukur Jenggot",
    description:
      "Pembentukan jenggot sesuai bentuk wajah untuk tampilan yang lebih tegas dan maskulin.",
    price: 55000,
    priceLabel: "Rp 55.000",
    duration: "40 menit",
    icon: "🧔",
    popular: false,
  },
  {
    id: 6,
    name: "Creambath Rambut",
    category: "Perawatan",
    description:
      "Perawatan rambut intensif dengan krim nutrisi pilihan untuk rambut kuat dan berkilau.",
    price: 90000,
    priceLabel: "Rp 90.000",
    duration: "75 menit",
    icon: "🌿",
    popular: false,
  },
  {
    id: 7,
    name: "Hair Coloring",
    category: "Perawatan",
    description:
      "Pewarnaan rambut profesional dengan produk pilihan. Tersedia natural hingga warna bold.",
    price: 150000,
    priceLabel: "Rp 150.000",
    duration: "120 menit",
    icon: "🎨",
    popular: false,
  },
  {
    id: 8,
    name: "Paket Lengkap",
    category: "Paket",
    description:
      "Potong rambut + cukur jenggot + creambath. Hemat lebih banyak dengan paket all-in-one.",
    price: 160000,
    priceLabel: "Rp 160.000",
    duration: "150 menit",
    icon: "👑",
    popular: true,
  },
];

// ── KATEGORI LAYANAN ─────────────────────────────────────────────
export const serviceCategories = [
  "Semua",
  "Potong Rambut",
  "Cukur Jenggot",
  "Perawatan",
  "Paket",
];

// ── BARBERS ──────────────────────────────────────────────────────
export const barbers = [
  {
    id: 1,
    name: "Arif Wijaya",
    role: "Master Barber",
    specialty: "Skin Fade & Pompadour",
    experience: "8 Tahun",
    rating: 4.9,
    reviews: 312,
    avatar: "👨‍🦱",
    bio: "Arif adalah master barber dengan keahlian khusus pada teknik fade modern dan gaya klasik. Berpengalaman di beberapa barbershop ternama Jakarta.",
    available: true,
    instagram: "@arifwijaya_barber",
  },
  {
    id: 2,
    name: "Bintang Saputra",
    role: "Senior Barber",
    specialty: "Classic Cut & Jenggot",
    experience: "5 Tahun",
    rating: 4.8,
    reviews: 245,
    avatar: "🧔",
    bio: "Bintang ahli dalam potongan klasik dan perawatan jenggot. Dikenal dengan teknik hot towel shave yang menenangkan.",
    available: true,
    instagram: "@bintang_cuts",
  },
  {
    id: 3,
    name: "Cahyo Nugroho",
    role: "Senior Barber",
    specialty: "Hair Coloring & Creambath",
    experience: "6 Tahun",
    rating: 4.7,
    reviews: 189,
    avatar: "👨‍🎨",
    bio: "Cahyo spesialis pewarnaan rambut dan perawatan intensif. Selalu mengikuti tren warna terkini dari Korea dan Eropa.",
    available: false,
    instagram: "@cahyo_hairart",
  },
  {
    id: 4,
    name: "Dimas Pratama",
    role: "Junior Barber",
    specialty: "Modern Fade & Styling",
    experience: "2 Tahun",
    rating: 4.6,
    reviews: 98,
    avatar: "👨‍💈",
    bio: "Dimas membawa energi segar dengan teknik modern dan update tren terkini. Favorit pelanggan muda yang ingin tampil kekinian.",
    available: true,
    instagram: "@dimas_barberboy",
  },
];

// ── TIME SLOTS ───────────────────────────────────────────────────
export const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00", "17:30", "18:00", "18:30",
];

// ── TESTIMONI ────────────────────────────────────────────────────
export const testimonials = [
  {
    id: 1,
    name: "Fajar Ramadhan",
    occupation: "Software Engineer",
    text: "Sudah 2 tahun langganan di sini. Mas Arif selalu bisa baca keinginan gue tanpa banyak jelasin. Hasilnya konsisten dan rapi banget!",
    rating: 5,
    avatar: "😎",
    service: "Skin Fade",
  },
  {
    id: 2,
    name: "Kevin Hartono",
    occupation: "Mahasiswa",
    text: "Pertama kali coba Paket Lengkap dan langsung ketagihan. Worth banget harganya, pelayanannya juga ramah. Pasti balik lagi!",
    rating: 5,
    avatar: "🙂",
    service: "Paket Lengkap",
  },
  {
    id: 3,
    name: "Reza Ananda",
    occupation: "Desainer Grafis",
    text: "Coloring rambut sama Mas Cahyo hasilnya keren banget. Warnanya rata dan tahan lama. Nggak nyesal sama sekali!",
    rating: 5,
    avatar: "😄",
    service: "Hair Coloring",
  },
  {
    id: 4,
    name: "Gilang Permana",
    occupation: "Entrepreneur",
    text: "Tempatnya nyaman, AC dingin, WiFi kenceng. Nunggunya nggak berasa. Barbernya juga expert semua. Highly recommended!",
    rating: 5,
    avatar: "🤵",
    service: "Classic Haircut",
  },
  {
    id: 5,
    name: "Andre Santoso",
    occupation: "Guru",
    text: "Pompadour yang dibuat Mas Arif bener-bener sesuai ekspektasi. Udah lama cari barber yang bisa bikin gaya ini dengan beneran.",
    rating: 5,
    avatar: "👨‍🏫",
    service: "Pompadour",
  },
  {
    id: 6,
    name: "Hendra Kusuma",
    occupation: "Dokter",
    text: "Booking online-nya gampang banget. Datang tepat waktu langsung dilayani. Nggak perlu antre lama. Ini yang bikin saya betah!",
    rating: 5,
    avatar: "👨‍⚕️",
    service: "Cukur Jenggot",
  },
];

// ── GALERI ───────────────────────────────────────────────────────
export const gallery = [
  { id: 1, title: "Classic Side Part", category: "Haircut", emoji: "✂️", desc: "Clean side part dengan fade halus di samping" },
  { id: 2, title: "High Skin Fade", category: "Fade", emoji: "💈", desc: "Skin fade tinggi dengan tekstur di atas" },
  { id: 3, title: "Pompadour Modern", category: "Haircut", emoji: "🎩", desc: "Pompadour kontemporer dengan sisi rapi" },
  { id: 4, title: "Bearded Gentleman", category: "Jenggot", emoji: "🧔", desc: "Jenggot tebal yang dibentuk sempurna" },
  { id: 5, title: "Textured Quiff", category: "Haircut", emoji: "💇‍♂️", desc: "Quiff bertekstur dengan natural finish" },
  { id: 6, title: "Buzz Cut Clean", category: "Haircut", emoji: "⚡", desc: "Buzz cut presisi yang rapi dan maskulin" },
  { id: 7, title: "French Crop", category: "Haircut", emoji: "🇫🇷", desc: "French crop dengan fringe yang rapi" },
  { id: 8, title: "Hot Towel Shave", category: "Jenggot", emoji: "🪒", desc: "Cukur tradisional dengan hot towel" },
  { id: 9, title: "Undercut Slick", category: "Haircut", emoji: "🌊", desc: "Undercut dengan slick back styling" },
];

// ── GALERI KATEGORI ──────────────────────────────────────────────
export const galleryCategories = ["Semua", "Haircut", "Fade", "Jenggot"];

// ── NAVIGASI ─────────────────────────────────────────────────────
export const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/services", label: "Layanan" },
  { href: "/barbers", label: "Barber" },
  { href: "/gallery", label: "Galeri" },
  { href: "/submission", label: "Submission" },
  { href: "/booking", label: "Booking Sekarang" },
];

// ── INFO BARBERSHOP ──────────────────────────────────────────────
export const shopInfo = {
  name: "BarberKing",
  tagline: "Where Style Meets Tradition",
  address: "Jl. Pemuda No. 45, Medan, Sumatera Utara",
  phone: "+62 812-3456-7890",
  email: "hello@barberking.id",
  instagram: "@barberking_medan",
  hours: {
    weekday: "09:00 – 21:00",
    weekend: "08:00 – 22:00",
    closed: "–",
  },
  features: ["Master Barber Tersertifikasi", "Produk Premium", "Booking Online 24/7", "Ruang Ber-AC & WiFi"],
};

// ── ANGGOTA TIM (untuk halaman Submission) ───────────────────────
export const teamMembers = [
  { id: 1, name: "Nama Anggota 1", nim: "20XXXXXXXX", role: "Frontend" },
  { id: 2, name: "Nama Anggota 2", nim: "20XXXXXXXX", role: "Backend" },
  { id: 3, name: "Nama Anggota 3", nim: "20XXXXXXXX", role: "Designer" },
  { id: 4, name: "Nama Anggota 4", nim: "20XXXXXXXX", role: "Fullstack" },
];

// ── STATISTIK HERO ───────────────────────────────────────────────
export const heroStats = [
  { value: "5+", label: "Tahun Pengalaman" },
  { value: "4", label: "Barber Expert" },
  { value: "2K+", label: "Pelanggan Puas" },
  { value: "4.9", label: "Rating Bintang" },
];