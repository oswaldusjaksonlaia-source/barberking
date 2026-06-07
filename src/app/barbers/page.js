import BarberCard from "@/components/BarberCard";
import Link from "next/link";
import { barbers } from "@/data/dummy";

// ================================================================
// METADATA halaman Barber
// ✅ Kriteria: Metadata per halaman
// ================================================================
export const metadata = {
  title: "Barber Kami",
  description: "Kenali tim master barber BarberKing — berpengalaman, bersertifikasi, dan siap membuat Anda tampil terbaik.",
};

// ================================================================
// HALAMAN BARBER
// ✅ Kriteria: Routing, Component (BarberCard), Data Dummy
// ================================================================
export default function BarbersPage() {
  const available = barbers.filter((b) => b.available);
  const busy      = barbers.filter((b) => !b.available);

  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="page-hero-bg" />
        <div className="container">
          <div className="ornament" style={{ justifyContent: "center", marginBottom: "14px" }}>
            <div className="ornament-line" />
            <span className="ornament-text">Tim Profesional</span>
            <div className="ornament-line right" />
          </div>
          <h1 className="page-hero-title">
            Master <span className="gold italic-serif">Barber</span> Kami
          </h1>
          <p className="page-hero-desc">
            Setiap barber kami adalah seniman — terlatih, berdedikasi, dan
            siap memberikan pengalaman terbaik untuk Anda.
          </p>
        </div>
      </section>

      <section style={{ padding: "0 0 96px" }}>
        <div className="container">
          {/* Tersedia */}
          <div style={{ marginBottom: "56px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem" }}>
                Tersedia Sekarang
              </h2>
              <span className="badge badge-green">● {available.length} Barber</span>
            </div>
            <div className="grid-4">
              {available.map((b, i) => (
                <div key={b.id} data-animate data-delay={i * 120}>
                  <BarberCard barber={b} />
                </div>
              ))}
            </div>
          </div>

          {/* Sedang tidak tersedia */}
          {busy.length > 0 && (
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px" }}>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem" }}>
                  Sedang Tidak Tersedia
                </h2>
                <span className="badge badge-red">● {busy.length} Barber</span>
              </div>
              <div className="grid-4">
                {busy.map((b, i) => (
                  <div key={b.id} data-animate data-delay={i * 120} style={{ opacity: 0.7 }}>
                    <BarberCard barber={b} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div style={{ textAlign: "center", marginTop: "64px", padding: "48px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)" }} data-animate>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", marginBottom: "12px" }}>
              Sudah Pilih Barber?
            </p>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "24px" }}>
              Langsung booking sekarang dan pastikan jadwal favorit Anda!
            </p>
            <Link href="/booking" className="btn btn-gold">✂️ Booking Sekarang</Link>
          </div>
        </div>
      </section>
    </>
  );
}