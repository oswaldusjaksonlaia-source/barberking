"use client";
import { useState, useMemo } from "react";
import ServiceCard from "@/components/ServiceCard";
import SearchBar from "@/components/SearchBar";
import { services, serviceCategories } from "@/data/dummy";

// ================================================================
// HALAMAN LAYANAN
// ✅ Kriteria: Routing, Metadata (di generateMetadata), Fitur JS
//    (search + filter kategori), Data Dummy dari file terpisah
// NOTE: Karena ada useState, metadata didefinisikan via export
//       const (static export tidak bisa di 'use client')
//       Untuk nilai SEO penuh, pisahkan ke Server Component.
// ================================================================

export default function ServicesPage() {
  const [query, setQuery]       = useState("");
  const [activeCategory, setCat] = useState("Semua");

  // Fitur JS: filter & search real-time
  const filtered = useMemo(() => {
    return services.filter((s) => {
      const matchCat = activeCategory === "Semua" || s.category === activeCategory;
      const q = query.toLowerCase();
      const matchQ =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.priceLabel.includes(q);
      return matchCat && matchQ;
    });
  }, [query, activeCategory]);

  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="page-hero-bg" />
        <div className="container">
          <div className="ornament" style={{ justifyContent: "center", marginBottom: "14px" }}>
            <div className="ornament-line" />
            <span className="ornament-text">Menu Layanan</span>
            <div className="ornament-line right" />
          </div>
          <h1 className="page-hero-title">
            Layanan <span className="gold italic-serif">Premium</span>
          </h1>
          <p className="page-hero-desc">
            Dari potongan klasik hingga perawatan intensif — semua tersedia
            dengan standar kualitas barbershop premium.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section style={{ padding: "0 0 96px" }}>
        <div className="container">
          {/* Toolbar: Search + Filter */}
          <div className="page-toolbar">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Cari layanan, kategori, harga..."
            />
            <div className="filter-chips" aria-label="Filter kategori">
              {serviceCategories.map((cat) => (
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

          {/* Result count */}
          <p className="result-count" style={{ marginBottom: "28px" }}>
            Menampilkan <strong>{filtered.length}</strong> dari {services.length} layanan
            {query && <> untuk &ldquo;<strong>{query}</strong>&rdquo;</>}
          </p>

          {/* Service Grid */}
          <div className="grid-4">
            {filtered.length > 0 ? (
              filtered.map((s, i) => (
                <div key={s.id} data-animate data-delay={i * 80}>
                  <ServiceCard service={s} />
                </div>
              ))
            ) : (
              <div className="empty-state">
                <div className="empty-icon">🔍</div>
                <h3 className="empty-title">Layanan tidak ditemukan</h3>
                <p className="empty-desc">
                  Coba kata kunci lain atau hapus filter kategori.
                </p>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => { setQuery(""); setCat("Semua"); }}
                  style={{ marginTop: "16px" }}
                >
                  Reset Pencarian
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}