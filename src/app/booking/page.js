import BookingForm from "@/components/BookingForm";
import { shopInfo } from "@/data/dummy";

// ================================================================
// METADATA halaman Booking
// ✅ Kriteria: Metadata per halaman
// ================================================================
export const metadata = {
  title: "Booking Online",
  description: "Booking jadwal potong rambut di BarberKing secara online. Pilih barber, layanan, tanggal, dan waktu yang Anda inginkan.",
};

// ================================================================
// HALAMAN BOOKING
// ✅ Kriteria: Routing, Component (BookingForm), Layout
// ================================================================
export default function BookingPage() {
  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="page-hero-bg" />
        <div className="container">
          <div className="ornament" style={{ justifyContent: "center", marginBottom: "14px" }}>
            <div className="ornament-line" />
            <span className="ornament-text">Reservasi Online</span>
            <div className="ornament-line right" />
          </div>
          <h1 className="page-hero-title">
            Booking <span className="gold italic-serif">Jadwal</span>
          </h1>
          <p className="page-hero-desc">
            Pilih barber, layanan, dan jadwal favorit Anda. Proses cepat,
            konfirmasi instan via WhatsApp.
          </p>
        </div>
      </section>

      <section style={{ padding: "0 0 96px" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: "32px", alignItems: "start" }}>
            {/* Form Booking */}
            <div>
              <BookingForm />
            </div>

            {/* Sidebar Info */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* Jam Operasional */}
              <div className="info-box">
                <div className="info-icon">🕐</div>
                <div>
                  <p className="info-title">Jam Operasional</p>
                  <p className="info-text">
                    Senin – Jumat: {shopInfo.hours.weekday}<br />
                    Sabtu – Minggu: {shopInfo.hours.weekend}
                  </p>
                </div>
              </div>

              {/* Lokasi */}
              <div className="info-box">
                <div className="info-icon">📍</div>
                <div>
                  <p className="info-title">Lokasi</p>
                  <p className="info-text">{shopInfo.address}</p>
                </div>
              </div>

              {/* Kontak */}
              <div className="info-box">
                <div className="info-icon">📱</div>
                <div>
                  <p className="info-title">WhatsApp</p>
                  <p className="info-text">{shopInfo.phone}</p>
                </div>
              </div>

              {/* Tips */}
              <div style={{ background: "var(--gold-dim)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: "var(--radius-lg)", padding: "20px" }}>
                <p style={{ fontFamily: "var(--font-display)", fontWeight: "600", marginBottom: "10px", color: "var(--gold)" }}>
                  💡 Tips Booking
                </p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
                  {[
                    "Booking minimal 1 jam sebelumnya",
                    "Datang tepat waktu agar slot tidak hangus",
                    "Bisa reschedule via WhatsApp",
                    "Pembayaran di tempat (cash/QRIS)"
                  ].map((tip) => (
                    <li key={tip} style={{ fontSize: "0.84rem", color: "var(--text-secondary)", display: "flex", gap: "8px" }}>
                      <span style={{ color: "var(--gold)", flexShrink: 0 }}>✓</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Responsive: stack on mobile */}
      <style>{`
        @media (max-width: 860px) {
          section > .container > div[style] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}