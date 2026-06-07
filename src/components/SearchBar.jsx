"use client";

// ================================================================
// SEARCH BAR COMPONENT
// ✅ Kriteria: Component, Fitur JS (search)
// Props: value, onChange, placeholder
// ================================================================
export default function SearchBar({ value, onChange, placeholder = "Cari layanan..." }) {
  return (
    <div className="search-wrapper" role="search">
      <span className="search-icon-left" aria-hidden="true">🔍</span>

      <input
        type="search"
        className="search-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Cari"
        autoComplete="off"
        spellCheck="false"
      />

      {value && (
        <button
          className="search-clear"
          onClick={() => onChange("")}
          aria-label="Hapus pencarian"
          type="button"
        >
          ✕
        </button>
      )}
    </div>
  );
}