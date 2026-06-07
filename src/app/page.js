import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import BarberCard from "@/components/BarberCard";
import { services, barbers, testimonials, heroStats, shopInfo } from "@/data/dummy";

// ================================================================
// METADATA halaman Beranda
// ✅ Kriteria: Metadata per halaman
// ================================================================
export const metadata = {
  title: "BarberKing — Where Style Meets Tradition",
  description: "Barbershop premium di Medan. Potong rambut, cukur jenggot, dan perawatan rambut oleh barber profesional.",
};

export default function HomePage() {
  const featuredServices = services.filter((s) => s.popular);
  const featuredBarbers  = barbers.slice(0, 3);

  return (
    <>
      {/* ══════════════════════════════════════
          HERO
          ══════════════════════════════════════ */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-bg" />
        <div className="hero-pattern" />
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-scissors-spin">✂️</span>
              Premium Barbershop Medan #1
            </div>

            <h1 className="hero-title" id="hero-title">
              BARBER
              <span className="gold italic-serif">KING</span>
            </h1>
            <p className="hero-title-sub">Where Style Meets Tradition</p>

            <p className="hero-desc">
              Tampil percaya diri dengan sentuhan tangan para master barber
              berpengalaman. Dari classic cut hingga skin fade modern —
              semua dikerjakan dengan presisi dan dedikasi.
            </p>

            <div className="hero-actions">
              <Link href="/booking" className="btn btn-gold">
                ✂️ Booking Sekarang
              </Link>
              <Link href="/services" className="btn btn-outline">
                Lihat Layanan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          STATS STRIP
          ══════════════════════════════════════ */}
      <section className="stats-strip" aria-label="Statistik BarberKing">
        <div className="container">
          <div className="grid-4">
            {heroStats.map((s, i) => (
              <div key={s.value} className="stat-item" data-animate data-delay={i * 100}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          LAYANAN POPULER — data dari dummy.js
          ══════════════════════════════════════ */}
      <section className="section" aria-labelledby="services-title">
        <div className="container">
          <div className="section-header-center" data-animate>
            <div className="ornament" style={{ justifyContent: "center" }}>
              <div className="ornament-line" />
              <span className="ornament-text">Layanan Kami</span>
              <div className="ornament-line right" />
            </div>
            <h2 className="section-title" id="services-title">
              Layanan <span className="gold italic-serif">Terpopuler</span>
            </h2>
            <p className="section-desc">
              Dipilih oleh ribuan pelanggan — kualitas premium dengan harga terjangkau.
            </p>
          </div>

          <div className="grid-4">
            {featuredServices.map((s, i) => (
              <div key={s.id} data-animate data-delay={i * 100}>
                <ServiceCard service={s} />
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "48px" }} data-animate>
            <Link href="/services" className="btn btn-outline">
              Lihat Semua Layanan →
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          KEUNGGULAN
          ══════════════════════════════════════ */}
      <section className="section-sm" style={{ background: "var(--bg-surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <div className="section-header-center" data-animate>
            <div className="ornament" style={{ justifyContent: "center" }}>
              <div className="ornament-line" />
              <span className="ornament-text">Kenapa Kami?</span>
              <div className="ornament-line right" />
            </div>
            <h2 className="section-title">Standar <span className="gold italic-serif">Terbaik</span></h2>
          </div>
          <div className="grid-4">
            {shopInfo.features.map((feat, i) => (
              <div
                key={feat}
                data-animate data-delay={i * 100}
                style={{
                  textAlign: "center", padding: "28px 20px",
                  background: "var(--bg-card)", border: "1px solid var(--border)",
                  borderRadius: "var(--radius-lg)",
                  fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: "1.6"
                }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "12px" }}>
                  {["🏅","💎","📱","❄️"][i]}
                </div>
                <p style={{ fontFamily: "var(--font-display)", fontWeight: "600", color: "var(--text)", marginBottom: "6px" }}>
                  {feat}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          BARBER PREVIEW — data dari dummy.js
          ══════════════════════════════════════ */}
      <section className="section" aria-labelledby="barbers-title">
        <div className="container">
          <div className="section-header-center" data-animate>
            <div className="ornament" style={{ justifyContent: "center" }}>
              <div className="ornament-line" />
              <span className="ornament-text">Tim Kami</span>
              <div className="ornament-line right" />
            </div>
            <h2 className="section-title" id="barbers-title">
              Master <span className="gold italic-serif">Barber</span>
            </h2>
            <p className="section-desc">
              Bertemu dengan para ahli kami — berpengalaman, bersertifikasi, dan
              berdedikasi penuh untuk penampilan terbaik Anda.
            </p>
          </div>

          <div className="grid-3">
            {featuredBarbers.map((b, i) => (
              <div key={b.id} data-animate data-delay={i * 150}>
                <BarberCard barber={b} />
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "48px" }} data-animate>
            <Link href="/barbers" className="btn btn-outline">
              Lihat Semua Barber →
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          TESTIMONI — data dari dummy.js
          ══════════════════════════════════════ */}
      <section className="section" style={{ background: "var(--bg-surface)", borderTop: "1px solid var(--border)" }} aria-labelledby="testi-title">
        <div className="container">
          <div className="section-header-center" data-animate>
            <div className="ornament" style={{ justifyContent: "center" }}>
              <div className="ornament-line" />
              <span className="ornament-text">Ulasan Pelanggan</span>
              <div className="ornament-line right" />
            </div>
            <h2 className="section-title" id="testi-title">
              Kata <span className="gold italic-serif">Mereka</span>
            </h2>
          </div>

          <div className="grid-3">
            {testimonials.map((t, i) => (
              <div
                key={t.id}
                data-animate data-delay={i * 100}
                style={{
                  background: "var(--bg-card)", border: "1px solid var(--border)",
                  borderRadius: "var(--radius-lg)", padding: "28px"
                }}
              >
                <p style={{ fontSize: "1.6rem", marginBottom: "12px" }}>
                  {"⭐".repeat(t.rating)}
                </p>
                <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: "1.7", marginBottom: "20px", fontStyle: "italic" }}>
                  &ldquo;{t.text}&rdquo;
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "1.8rem" }}>{t.avatar}</span>
                  <div>
                    <p style={{ fontWeight: "700", fontSize: "0.9rem" }}>{t.name}</p>
                    <p style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{t.occupation} · {t.service}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CTA BOOKING
          ══════════════════════════════════════ */}
      <section className="section-sm">
        <div className="container">
          <div style={{ textAlign: "center" }} data-animate>
            <div className="ornament" style={{ justifyContent: "center", marginBottom: "16px" }}>
              <div className="ornament-line" />
              <span className="ornament-text">Reservasi</span>
              <div className="ornament-line right" />
            </div>
            <h2 className="section-title">
              Siap Tampil <span className="gold italic-serif">Percaya Diri?</span>
            </h2>
            <p className="section-desc" style={{ margin: "0 auto 36px" }}>
              Booking sekarang dalam hitungan menit. Pilih barber, layanan, dan jadwal yang paling pas.
            </p>
            <Link href="/booking" className="btn btn-gold" style={{ fontSize: "1rem", padding: "16px 40px" }}>
              ✂️ Booking Sekarang
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}