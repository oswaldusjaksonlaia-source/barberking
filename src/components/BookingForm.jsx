"use client";
import { useState } from "react";
import Link from "next/link";
import { barbers, services, timeSlots } from "@/data/dummy";

// ================================================================
// BOOKING FORM COMPONENT
// ✅ Kriteria: Component, Fitur JS (form interaktif)
// State: pilihan barber, layanan, tanggal, waktu, data diri
// ================================================================
export default function BookingForm() {
  const [step, setStep]             = useState(1); // 1=pilih, 2=detail, 3=sukses
  const [selectedBarber, setBarber] = useState(null);
  const [selectedService, setService] = useState(null);
  const [selectedDate, setDate]     = useState("");
  const [selectedTime, setTime]     = useState("");
  const [form, setForm]             = useState({ name: "", phone: "", notes: "" });
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState("");

  // Tanggal minimum: hari ini
  const today = new Date().toISOString().split("T")[0];

  const handleFormChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validateStep1 = () => {
    if (!selectedBarber) return "Pilih barber terlebih dahulu.";
    if (!selectedService) return "Pilih layanan terlebih dahulu.";
    if (!selectedDate) return "Pilih tanggal booking.";
    if (!selectedTime) return "Pilih waktu booking.";
    return "";
  };

  const handleNext = () => {
    const err = validateStep1();
    if (err) { setError(err); return; }
    setError("");
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async () => {
    if (!form.name.trim()) { setError("Nama wajib diisi."); return; }
    if (!form.phone.trim()) { setError("Nomor HP wajib diisi."); return; }
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500)); // simulasi proses
    setLoading(false);
    setStep(3);
  };

  // ── STEP 3: Sukses ─────────────────────────────────────────
  if (step === 3) {
    const chosenBarber  = barbers.find((b) => b.id === selectedBarber);
    const chosenService = services.find((s) => s.id === selectedService);
    return (
      <div className="booking-form-box" style={{ textAlign: "center" }}>
        <div style={{ fontSize: "4rem", marginBottom: "20px" }}>✅</div>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", marginBottom: "12px" }}>
          Booking Berhasil!
        </h2>
        <p style={{ color: "var(--text-secondary)", marginBottom: "32px", fontSize: "0.95rem" }}>
          Terima kasih, <strong>{form.name}</strong>! Booking Anda telah diterima.
        </p>
        <div style={{ background: "var(--bg-raised)", borderRadius: "var(--radius)", padding: "24px", textAlign: "left", marginBottom: "32px" }}>
          {[
            ["Barber", chosenBarber?.name],
            ["Layanan", chosenService?.name],
            ["Harga", chosenService?.priceLabel],
            ["Tanggal", selectedDate],
            ["Waktu", selectedTime],
            ["Nama", form.name],
            ["No. HP", form.phone],
          ].map(([label, val]) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border-subtle)", fontSize: "0.88rem" }}>
              <span style={{ color: "var(--text-muted)" }}>{label}</span>
              <span style={{ fontWeight: "600" }}>{val}</span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "24px" }}>
          📱 Konfirmasi akan dikirim ke <strong>{form.phone}</strong> via WhatsApp.
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn btn-gold" onClick={() => { setStep(1); setBarber(null); setService(null); setDate(""); setTime(""); setForm({ name: "", phone: "", notes: "" }); }}>
            Booking Lagi
          </button>
          <Link href="/" className="btn btn-outline">Ke Beranda</Link>
        </div>
      </div>
    );
  }

  // ── STEP 2: Detail Diri ────────────────────────────────────
  if (step === 2) {
    const chosenBarber  = barbers.find((b) => b.id === selectedBarber);
    const chosenService = services.find((s) => s.id === selectedService);
    return (
      <div className="booking-form-box">
        <div style={{ marginBottom: "28px" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", marginBottom: "8px" }}>Konfirmasi Booking</h3>
          <div style={{ background: "var(--bg-raised)", borderRadius: "var(--radius-sm)", padding: "16px", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
            ✂️ <strong style={{ color: "var(--text)" }}>{chosenService?.name}</strong> bersama{" "}
            <strong style={{ color: "var(--gold)" }}>{chosenBarber?.name}</strong> — {selectedDate} pukul {selectedTime}
          </div>
        </div>

        {error && <div className="error-banner">⚠️ {error}</div>}

        <div className="form-group">
          <label className="form-label">Nama Lengkap *</label>
          <input className="form-input" name="name" value={form.name} onChange={handleFormChange} placeholder="Masukkan nama lengkap Anda" />
        </div>
        <div className="form-group">
          <label className="form-label">Nomor HP / WhatsApp *</label>
          <input className="form-input" name="phone" type="tel" value={form.phone} onChange={handleFormChange} placeholder="cth: 08123456789" />
        </div>
        <div className="form-group">
          <label className="form-label">Catatan Tambahan (opsional)</label>
          <textarea className="form-textarea" name="notes" value={form.notes} onChange={handleFormChange} placeholder="Contoh: preferensi panjang rambut, alergi produk, dll." />
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <button className="btn btn-ghost" onClick={() => { setStep(1); setError(""); }}>← Kembali</button>
          <button className="btn btn-gold" onClick={handleSubmit} disabled={loading} style={{ flex: 1 }}>
            {loading ? "Memproses..." : "Konfirmasi Booking ✓"}
          </button>
        </div>
      </div>
    );
  }

  // ── STEP 1: Pilih Barber, Layanan, Jadwal ─────────────────
  return (
    <div className="booking-form-box">
      {error && <div className="error-banner">⚠️ {error}</div>}

      {/* Pilih Barber */}
      <div className="booking-step">
        <p className="booking-step-label">
          <span className="step-num">1</span> Pilih Barber
        </p>
        <div className="booking-options">
          {barbers.filter((b) => b.available).map((b) => (
            <button
              key={b.id}
              className={`booking-option${selectedBarber === b.id ? " selected" : ""}`}
              onClick={() => setBarber(b.id)}
            >
              {b.avatar} {b.name}
              <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginLeft: "4px" }}>
                ⭐{b.rating}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Pilih Layanan */}
      <div className="booking-step">
        <p className="booking-step-label">
          <span className="step-num">2</span> Pilih Layanan
        </p>
        <div className="booking-options">
          {services.map((s) => (
            <button
              key={s.id}
              className={`booking-option${selectedService === s.id ? " selected" : ""}`}
              onClick={() => setService(s.id)}
            >
              {s.icon} {s.name}
              <span style={{ fontSize: "0.72rem", color: "var(--gold)", marginLeft: "4px" }}>
                {s.priceLabel}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Pilih Tanggal */}
      <div className="booking-step">
        <p className="booking-step-label">
          <span className="step-num">3</span> Pilih Tanggal
        </p>
        <input
          type="date"
          className="booking-date"
          min={today}
          value={selectedDate}
          onChange={(e) => setDate(e.target.value)}
          style={{ maxWidth: "280px" }}
        />
      </div>

      {/* Pilih Waktu */}
      <div className="booking-step">
        <p className="booking-step-label">
          <span className="step-num">4</span> Pilih Waktu
        </p>
        <div className="time-grid">
          {timeSlots.map((t) => (
            <button
              key={t}
              className={`booking-option${selectedTime === t ? " selected" : ""}`}
              onClick={() => setTime(t)}
              style={{ textAlign: "center", padding: "9px 8px", fontSize: "0.85rem" }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <button className="btn btn-gold btn-full" onClick={handleNext} style={{ marginTop: "8px" }}>
        Lanjut → Isi Data Diri
      </button>
    </div>
  );
}