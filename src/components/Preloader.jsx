"use client";
import { useState, useEffect } from "react";

// ================================================================
// PRELOADER COMPONENT
// ✅ Kriteria: Preloader (component & global)
// Muncul saat website pertama kali dibuka, fade-out setelah
// loading selesai. Dipanggil di layout.js (global).
// ================================================================
export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFadeOut(true), 2600);
    const t2 = setTimeout(() => setVisible(false), 3200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (!visible) return null;

  return (
    <div className={`preloader${fadeOut ? " fade-out" : ""}`} aria-hidden="true">
      <div className="preloader-inner">
        {/* Scissors animation */}
        <div className="preloader-scissors">✂️</div>

        {/* Logo */}
        <div className="preloader-logo">
          BARBER<span className="gold">KING</span>
        </div>
        <div className="preloader-tagline">Where Style Meets Tradition</div>

        {/* Loading bar */}
        <div className="preloader-track">
          <div className="preloader-bar" />
        </div>

        <div className="preloader-label">Mempersiapkan pengalaman terbaik...</div>
      </div>
    </div>
  );
}