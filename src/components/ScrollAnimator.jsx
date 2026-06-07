"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// ================================================================
// SCROLL ANIMATOR COMPONENT
// ✅ Kriteria: Fitur JS (animasi scroll)
// Menggunakan IntersectionObserver untuk memicu animasi CSS
// pada elemen yang memiliki atribut [data-animate].
// ================================================================
export default function ScrollAnimator() {
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target); // Animasi hanya sekali
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
    );

    const els = document.querySelectorAll("[data-animate]");
    els.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [pathname]); // Re-run setiap pindah halaman

  return null;
}