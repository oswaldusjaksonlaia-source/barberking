import Link from "next/link";

// ================================================================
// BARBER CARD COMPONENT
// ✅ Kriteria: Component (pemisahan komponen)
// Props: barber (object dari data/dummy.js)
// ================================================================
export default function BarberCard({ barber }) {
  const { avatar, name, role, specialty, experience, rating, reviews, bio, available, instagram } = barber;

  return (
    <article className="barber-card">
      {/* Avatar + status */}
      <div className="barber-avatar-wrap">
        <div className="barber-avatar" aria-label={`Foto ${name}`}>
          {avatar}
        </div>
        <span
          className={`barber-status ${available ? "available" : "busy"}`}
          title={available ? "Tersedia" : "Sedang tidak tersedia"}
        />
      </div>

      {/* Info */}
      <h3 className="barber-name">{name}</h3>
      <p className="barber-role">{role}</p>
      <p className="barber-specialty">{specialty}</p>

      {/* Stats */}
      <div className="barber-stats">
        <div>
          <div className="barber-stat-val">⭐ {rating}</div>
          <div className="barber-stat-lbl">{reviews} ulasan</div>
        </div>
        <div>
          <div className="barber-stat-val">{experience}</div>
          <div className="barber-stat-lbl">Pengalaman</div>
        </div>
      </div>

      <p className="barber-bio">{bio}</p>
      <p className="barber-ig">📸 {instagram}</p>

      {available && (
        <Link href="/booking" className="btn btn-outline btn-sm" style={{ marginTop: "16px", display: "inline-flex" }}>
          Book Barber Ini
        </Link>
      )}
    </article>
  );
}