"use client";
import { useState } from "react";
import { gallery, galleryCategories } from "@/data/dummy";

// ================================================================
// HALAMAN GALERI
// ✅ Kriteria: Routing, Fitur JS (filter kategori, hover efek),
//    Data Dummy dari file terpisah
// ================================================================
export default function GalleryPage() {
  const [activeCategory, setCat] = useState("Semua");

  const filtered = gallery.filter(
    (g) => activeCategory === "Semua" || g.category === activeCategory
  );

  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="page-hero-bg" />
        <div className="container">
          <div className="ornament" style={{ justifyContent: "center", marginBottom: "14px" }}>
            <div className="ornament-line" />
            <span className="ornament-text">Portofolio</span>
            <div className="ornament-line right" />
          </div>
          <h1 className="page-hero-title">
            Galeri <span className="gold italic-serif">Karya</span>
          </h1>
          <p className="page-hero-desc">
            Setiap potongan adalah karya seni. Lihat hasil kerja tangan
            para master barber kami.
          </p>
        </div>
      </section>

      <section style={{ padding: "0 0 96px" }}>
        <div className="container">
          {/* Filter chips */}
          <div className="page-toolbar" style={{ justifyContent: "center", marginBottom: "40px" }}>
            <div className="filter-chips">
              {galleryCategories.map((cat) => (
                <button
                  key={cat}
                  className={`filter-chip${activeCategory === cat ? " active" : ""}`}
                  onClick={() => setCat(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Count */}
          <p className="result-count" style={{ textAlign: "center", marginBottom: "32px" }}>
            Menampilkan <strong>{filtered.length}</strong> karya
          </p>

          {/* Gallery grid */}
          <div className="gallery-grid">
            {filtered.map((g, i) => (
              <div key={g.id} className="gallery-card" data-animate data-delay={i * 80}>
                <span className="gallery-cat-badge">{g.category}</span>
                <div className="gallery-emoji" aria-hidden="true">{g.emoji}</div>
                <p style={{ fontFamily: "var(--font-display)", fontWeight: "600", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                  {g.title}
                </p>
                <div className="gallery-overlay">
                  <p className="gallery-overlay-title">{g.title}</p>
                  <p className="gallery-overlay-desc">{g.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{ textAlign: "center", marginTop: "64px" }} data-animate>
            <p style={{ color: "var(--text-secondary)", marginBottom: "20px", fontSize: "0.95rem" }}>
              Suka dengan hasilnya? Yuk booking sekarang!
            </p>
            <a href="/booking" className="btn btn-gold">✂️ Booking Sekarang</a>
          </div>
        </div>
      </section>
    </>
  );
}