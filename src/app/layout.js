import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import ScrollAnimator from "@/components/ScrollAnimator";

// ================================================================
// METADATA GLOBAL — diterapkan ke seluruh halaman website
// ================================================================
export const metadata = {
  title: {
    default: "BarberKing — Where Style Meets Tradition",
    template: "%s | BarberKing",
  },
  description:
    "BarberKing adalah barbershop premium di Medan. Potong rambut, cukur jenggot, dan perawatan rambut oleh barber profesional bersertifikasi.",
  keywords: [
    "barbershop", "potong rambut", "cukur jenggot", "barber Medan",
    "skin fade", "booking barber", "barbershop premium", "BarberKing",
  ],
  authors: [{ name: "BarberKing Team" }],
  creator: "BarberKing",
  metadataBase: new URL("https://barberking.id"),
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://barberking.id",
    siteName: "BarberKing",
    title: "BarberKing — Where Style Meets Tradition",
    description: "Barbershop premium dengan barber bersertifikasi, produk terbaik, dan booking online 24/7.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BarberKing",
    description: "Where Style Meets Tradition",
    creator: "@barberking_medan",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=DM+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {/* ── Preloader Global ── */}
        <Preloader />

        {/* ── Navbar Global ── */}
        <Navbar />

        {/* ── Konten Halaman ── */}
        <main>{children}</main>

        {/* ── Footer Global ── */}
        <Footer />

        {/* ── Scroll Animator Global ── */}
        <ScrollAnimator />
      </body>
    </html>
  );
}