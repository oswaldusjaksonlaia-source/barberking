import Link from "next/link";
import { shopInfo } from "@/data/dummy";

// ================================================================
// FOOTER COMPONENT — dipanggil di layout.js (global)
// ✅ Kriteria: Component, Layout
// ================================================================
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <div className="footer-logo">
              BARBER<span className="gold">KING</span>
            </div>
            <p className="footer-desc">{shopInfo.tagline}</p>
            <p className="footer-desc" style={{ marginTop: "8px" }}>{shopInfo.address}</p>
          </div>

          {/* Layanan */}
          <div>
            <p className="footer-col-title">Layanan</p>
            <ul className="footer-links">
              <li><Link href="/services">Classic Haircut</Link></li>
              <li><Link href="/services">Skin Fade</Link></li>
              <li><Link href="/services">Cukur Jenggot</Link></li>
              <li><Link href="/services">Hair Coloring</Link></li>
              <li><Link href="/services">Paket Lengkap</Link></li>
            </ul>
          </div>

          {/* Navigasi */}
          <div>
            <p className="footer-col-title">Navigasi</p>
            <ul className="footer-links">
              <li><Link href="/">Beranda</Link></li>
              <li><Link href="/barbers">Barber Kami</Link></li>
              <li><Link href="/gallery">Galeri</Link></li>
              <li><Link href="/booking">Booking</Link></li>
              <li><Link href="/submission">Submission</Link></li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <p className="footer-col-title">Kontak</p>
            <ul className="footer-links">
              <li><a href={`tel:${shopInfo.phone}`}>{shopInfo.phone}</a></li>
              <li><a href={`mailto:${shopInfo.email}`}>{shopInfo.email}</a></li>
              <li>
                <span style={{ color: "var(--text-secondary)", fontSize: "0.86rem" }}>
                  Weekday: {shopInfo.hours.weekday}
                </span>
              </li>
              <li>
                <span style={{ color: "var(--text-secondary)", fontSize: "0.86rem" }}>
                  Weekend: {shopInfo.hours.weekend}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">&copy; {year} BarberKing. All rights reserved.</p>
          <p className="footer-made">Dibuat dengan <span className="gold">♥</span> di Medan</p>
        </div>
      </div>
    </footer>
  );
}