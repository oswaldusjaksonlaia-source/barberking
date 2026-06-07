"use client";
import { useState, useEffect } from "react";

// ================================================================
// HALAMAN SUBMISSION
// ✅ Setiap anggota dapat mengupload:
//    - Link Video Presentasi (YouTube / Google Drive)
//    - Link GitHub Repository
// Data disimpan di localStorage agar persisten.
// ================================================================
export default function SubmissionPage() {
  const [submissions, setSubmissions] = useState([]);
  const [form, setForm] = useState({
    nama: "", nim: "", role: "", videoUrl: "", githubUrl: "",
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // Load submissions dari localStorage saat pertama render
  useEffect(() => {
    const saved = localStorage.getItem("barberking_submissions");
    if (saved) {
      try { setSubmissions(JSON.parse(saved)); } catch (_) {}
    }
  }, []);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const isValidUrl = (url) => {
    try { new URL(url); return true; } catch { return false; }
  };

  const handleSubmit = () => {
    setError("");
    if (!form.nama.trim())    return setError("Nama lengkap wajib diisi.");
    if (!form.nim.trim())     return setError("NIM wajib diisi.");
    if (!form.videoUrl.trim()) return setError("Link video presentasi wajib diisi.");
    if (!isValidUrl(form.videoUrl)) return setError("Format link video tidak valid. Pastikan diawali https://");
    if (!form.githubUrl.trim()) return setError("Link GitHub wajib diisi.");
    if (!isValidUrl(form.githubUrl)) return setError("Format link GitHub tidak valid.");

    const newEntry = { ...form, id: Date.now(), submittedAt: new Date().toLocaleString("id-ID") };
    const updated = [...submissions, newEntry];
    setSubmissions(updated);
    localStorage.setItem("barberking_submissions", JSON.stringify(updated));
    setForm({ nama: "", nim: "", role: "", videoUrl: "", githubUrl: "" });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 4000);
  };

  const handleDelete = (id) => {
    const updated = submissions.filter((s) => s.id !== id);
    setSubmissions(updated);
    localStorage.setItem("barberking_submissions", JSON.stringify(updated));
  };

  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="page-hero-bg" />
        <div className="container">
          <div className="ornament" style={{ justifyContent: "center", marginBottom: "14px" }}>
            <div className="ornament-line" />
            <span className="ornament-text">Tugas Kelompok</span>
            <div className="ornament-line right" />
          </div>
          <h1 className="page-hero-title">
            Submission <span className="gold italic-serif">Anggota</span>
          </h1>
          <p className="page-hero-desc">
            Setiap anggota tim wajib mengisi link video presentasi dan link
            repository GitHub masing-masing.
          </p>
        </div>
      </section>

      <section style={{ padding: "0 0 96px" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "start" }}>

            {/* ── FORM UPLOAD ── */}
            <div>
              <div style={{ marginBottom: "24px" }}>
                <div className="ornament" style={{ marginBottom: "8px" }}>
                  <div className="ornament-line" />
                  <span className="ornament-text">Form Upload</span>
                  <div className="ornament-line right" />
                </div>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem" }}>
                  Upload Submission Anda
                </h2>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "6px" }}>
                  Isi form berikut dengan data diri dan link yang diminta.
                </p>
              </div>

              {success && (
                <div className="success-banner">
                  ✅ Submission berhasil ditambahkan!
                </div>
              )}
              {error && (
                <div className="error-banner">⚠️ {error}</div>
              )}

              <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "32px" }}>
                {/* Nama */}
                <div className="form-group">
                  <label className="form-label">Nama Lengkap *</label>
                  <input
                    className="form-input" name="nama"
                    value={form.nama} onChange={handleChange}
                    placeholder="Masukkan nama lengkap sesuai KTM"
                  />
                </div>

                {/* NIM & Role */}
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">NIM *</label>
                    <input
                      className="form-input" name="nim"
                      value={form.nim} onChange={handleChange}
                      placeholder="Contoh: 2021110001"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Peran / Role</label>
                    <select className="form-input form-select" name="role" value={form.role} onChange={handleChange}>
                      <option value="">-- Pilih Role --</option>
                      <option>Frontend Developer</option>
                      <option>Backend Developer</option>
                      <option>UI/UX Designer</option>
                      <option>Fullstack Developer</option>
                      <option>Project Manager</option>
                      <option>Lainnya</option>
                    </select>
                  </div>
                </div>

                {/* Link Video */}
                <div className="form-group">
                  <label className="form-label">🎬 Link Video Presentasi *</label>
                  <input
                    className="form-input" name="videoUrl" type="url"
                    value={form.videoUrl} onChange={handleChange}
                    placeholder="https://youtube.com/... atau https://drive.google.com/..."
                  />
                  <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "6px" }}>
                    Gunakan link YouTube atau Google Drive. Pastikan akses dibuka (publik).
                  </p>
                </div>

                {/* Link GitHub */}
                <div className="form-group">
                  <label className="form-label">🐙 Link GitHub Repository *</label>
                  <input
                    className="form-input" name="githubUrl" type="url"
                    value={form.githubUrl} onChange={handleChange}
                    placeholder="https://github.com/username/nama-repo"
                  />
                  <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "6px" }}>
                    Pastikan repository berstatus publik agar dapat diakses dosen.
                  </p>
                </div>

                <button className="btn btn-gold btn-full" onClick={handleSubmit}>
                  📤 Submit Sekarang
                </button>
              </div>

              {/* Catatan penting */}
              <div style={{ marginTop: "20px", background: "var(--gold-dim)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: "var(--radius)", padding: "16px 20px" }}>
                <p style={{ fontFamily: "var(--font-display)", fontWeight: "600", color: "var(--gold)", marginBottom: "10px", fontSize: "0.9rem" }}>
                  📋 Panduan Submission
                </p>
                <ul style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                  {[
                    "Setiap anggota wajib submit secara individu",
                    "Deadline: Jumat, 15 Mei 2026 pukul 23:59",
                    "Video presentasi minimal 5 menit",
                    "GitHub wajib menampilkan commit history tim",
                    "Link video harus dapat diakses publik"
                  ].map((t) => (
                    <li key={t} style={{ fontSize: "0.82rem", color: "var(--text-secondary)", display: "flex", gap: "8px" }}>
                      <span style={{ color: "var(--gold)", flexShrink: 0 }}>✓</span> {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* ── DAFTAR SUBMISSION ── */}
            <div>
              <div style={{ marginBottom: "24px" }}>
                <div className="ornament" style={{ marginBottom: "8px" }}>
                  <div className="ornament-line" />
                  <span className="ornament-text">Daftar Submission</span>
                  <div className="ornament-line right" />
                </div>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem" }}>
                  Submission Masuk{" "}
                  <span className="badge badge-gold" style={{ fontSize: "0.75rem", verticalAlign: "middle", marginLeft: "4px" }}>
                    {submissions.length}
                  </span>
                </h2>
              </div>

              {submissions.length === 0 ? (
                <div style={{ background: "var(--bg-card)", border: "1px dashed var(--border)", borderRadius: "var(--radius-lg)", padding: "48px 24px", textAlign: "center" }}>
                  <div style={{ fontSize: "2.5rem", marginBottom: "14px" }}>📭</div>
                  <p style={{ fontWeight: "600", marginBottom: "6px" }}>Belum ada submission</p>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                    Jadilah yang pertama submit di atas!
                  </p>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {submissions.map((sub, i) => (
                    <div key={sub.id} className="submission-card">
                      {/* Nomor urut */}
                      <div className="sub-num">{i + 1}</div>

                      {/* Info anggota */}
                      <div className="sub-body">
                        <h4>{sub.nama}</h4>
                        <p className="sub-nim">
                          {sub.nim}{sub.role && <> · <span style={{ color: "var(--gold)" }}>{sub.role}</span></>}
                        </p>

                        {/* Link */}
                        <div className="sub-links">
                          <a
                            href={sub.videoUrl}
                            target="_blank" rel="noopener noreferrer"
                            className="sub-link sub-link-video"
                            title={sub.videoUrl}
                          >
                            🎬 Video
                          </a>
                          <a
                            href={sub.githubUrl}
                            target="_blank" rel="noopener noreferrer"
                            className="sub-link sub-link-github"
                            title={sub.githubUrl}
                          >
                            🐙 GitHub
                          </a>
                        </div>

                        <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: "8px" }}>
                          📅 {sub.submittedAt}
                        </p>
                      </div>

                      {/* Hapus */}
                      <button
                        onClick={() => handleDelete(sub.id)}
                        title="Hapus submission ini"
                        style={{ color: "var(--text-muted)", fontSize: "0.8rem", padding: "4px", flexShrink: 0, alignSelf: "flex-start", cursor: "pointer", background: "none", border: "none" }}
                        onMouseEnter={(e) => e.target.style.color = "#e07878"}
                        onMouseLeave={(e) => e.target.style.color = "var(--text-muted)"}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Progress bar */}
              {submissions.length > 0 && (
                <div style={{ marginTop: "24px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "16px 20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "10px" }}>
                    <span>Progress Kelompok</span>
                    <span style={{ color: "var(--gold)", fontWeight: "600" }}>{submissions.length} / 4 Anggota</span>
                  </div>
                  <div style={{ height: "6px", background: "var(--bg-raised)", borderRadius: "100px", overflow: "hidden" }}>
                    <div style={{
                      height: "100%",
                      width: `${Math.min((submissions.length / 4) * 100, 100)}%`,
                      background: "linear-gradient(90deg, var(--gold-dark), var(--gold-light))",
                      borderRadius: "100px",
                      transition: "width 0.5s ease"
                    }} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Responsive grid */}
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