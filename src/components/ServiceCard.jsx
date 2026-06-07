import Link from "next/link";

// ================================================================
// SERVICE CARD COMPONENT
// ✅ Kriteria: Component (pemisahan komponen)
// Props: service (object dari data/dummy.js)
// ================================================================
export default function ServiceCard({ service }) {
  const { icon, category, name, description, price, priceLabel, duration, popular } = service;

  return (
    <article className={`service-card${popular ? " popular" : ""}`}>
      {popular && <span className="popular-badge">Populer</span>}

      <div className="service-icon" aria-hidden="true">{icon}</div>
      <p className="service-category">{category}</p>
      <h3 className="service-name">{name}</h3>
      <p className="service-desc">{description}</p>

      <div className="service-meta">
        <span className="service-duration">
          <span>⏱</span> {duration}
        </span>
      </div>

      <div className="service-footer">
        <span className="service-price">{priceLabel}</span>
        <Link href="/booking" className="service-book-btn">
          Booking →
        </Link>
      </div>
    </article>
  );
}