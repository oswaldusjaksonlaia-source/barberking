'use client'

import { useState } from 'react'
import { siteConfig, faqs } from '@/data'
import { SectionHeader, AccordionItem } from '@/components/ui'

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Nama wajib diisi'
    if (!form.email.trim()) errs.email = 'Email wajib diisi'
    if (!form.message.trim()) errs.message = 'Pesan wajib diisi'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = () => {
    if (validate()) setSent(true)
  }

  return (
    <>
      {/* Hero */}
      <section style={{
        paddingTop: '140px', paddingBottom: '80px',
        background: '#0d0d0d', textAlign: 'center',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', padding: '0 24px' }}>
          <div className="section-label" style={{ marginBottom: '16px' }}>— Hubungi Kami</div>
          <h1 style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 700, color: '#e8e8e8', marginBottom: '16px',
          }}>
            <span className="text-gold-gradient">Kontak</span> & FAQ
          </h1>
          <p style={{ color: '#6b6b6b', lineHeight: 1.8 }}>
            Ada pertanyaan? Kami senang mendengar dari Anda.
          </p>
        </div>
      </section>

      {/* Contact + Form */}
      <section style={{ padding: '80px 0', background: '#0a0a0a' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '60px',
          }}>
            {/* Info */}
            <div>
              <h2 style={{
                fontFamily: 'var(--font-playfair)', fontSize: '1.8rem',
                color: '#e8e8e8', marginBottom: '32px',
              }}>
                Informasi Kontak
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {[
                  { icon: '📍', title: 'Alamat', lines: [siteConfig.address] },
                  { icon: '📞', title: 'Telepon', lines: [siteConfig.phone] },
                  { icon: '✉', title: 'Email', lines: [siteConfig.email] },
                  { icon: '🕐', title: 'Jam Buka', lines: [siteConfig.openHours, 'Senin: TUTUP'] },
                  { icon: '📸', title: 'Instagram', lines: [siteConfig.instagram] },
                ].map(item => (
                  <div key={item.title} style={{ display: 'flex', gap: '16px' }}>
                    <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>{item.icon}</span>
                    <div>
                      <div style={{
                        fontFamily: 'var(--font-dm-mono)', fontSize: '0.6rem',
                        letterSpacing: '0.2em', color: '#c9a84c',
                        textTransform: 'uppercase', marginBottom: '6px',
                      }}>
                        {item.title}
                      </div>
                      {item.lines.map((l, i) => (
                        <p key={i} style={{ color: '#a8a8a8', fontSize: '0.9rem', lineHeight: 1.7 }}>
                          {l}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div>
              <h2 style={{
                fontFamily: 'var(--font-playfair)', fontSize: '1.8rem',
                color: '#e8e8e8', marginBottom: '32px',
              }}>
                Kirim Pesan
              </h2>

              {sent ? (
                <div style={{
                  background: 'rgba(201,168,76,0.08)',
                  border: '1px solid rgba(201,168,76,0.3)',
                  padding: '40px', textAlign: 'center',
                }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>✓</div>
                  <h3 style={{
                    fontFamily: 'var(--font-playfair)', fontSize: '1.5rem',
                    color: '#c9a84c', marginBottom: '12px',
                  }}>
                    Pesan Terkirim!
                  </h3>
                  <p style={{ color: '#6b6b6b', lineHeight: 1.8 }}>
                    Tim kami akan merespons dalam 1×24 jam kerja.
                  </p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <label style={{
                        display: 'block', fontFamily: 'var(--font-dm-mono)',
                        fontSize: '0.6rem', letterSpacing: '0.2em', color: '#6b6b6b',
                        textTransform: 'uppercase', marginBottom: '8px',
                      }}>Nama *</label>
                      <input type="text" className="input-dark" placeholder="Nama Anda"
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                      {errors.name && (
                        <p style={{ color: '#c0392b', fontSize: '0.72rem', marginTop: '4px' }}>
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label style={{
                        display: 'block', fontFamily: 'var(--font-dm-mono)',
                        fontSize: '0.6rem', letterSpacing: '0.2em', color: '#6b6b6b',
                        textTransform: 'uppercase', marginBottom: '8px',
                      }}>Email *</label>
                      <input type="email" className="input-dark" placeholder="email@anda.com"
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                      {errors.email && (
                        <p style={{ color: '#c0392b', fontSize: '0.72rem', marginTop: '4px' }}>
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label style={{
                      display: 'block', fontFamily: 'var(--font-dm-mono)',
                      fontSize: '0.6rem', letterSpacing: '0.2em', color: '#6b6b6b',
                      textTransform: 'uppercase', marginBottom: '8px',
                    }}>Subjek</label>
                    <input type="text" className="input-dark" placeholder="Perihal pesan"
                      value={form.subject}
                      onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} />
                  </div>

                  <div>
                    <label style={{
                      display: 'block', fontFamily: 'var(--font-dm-mono)',
                      fontSize: '0.6rem', letterSpacing: '0.2em', color: '#6b6b6b',
                      textTransform: 'uppercase', marginBottom: '8px',
                    }}>Pesan *</label>
                    <textarea className="input-dark" rows={6}
                      placeholder="Tulis pesan Anda di sini..."
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      style={{ resize: 'vertical' }} />
                    {errors.message && (
                      <p style={{ color: '#c0392b', fontSize: '0.72rem', marginTop: '4px' }}>
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button className="btn-gold" onClick={handleSubmit}
                    style={{ alignSelf: 'flex-start', marginTop: '8px' }}>
                    <span>Kirim Pesan</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '100px 0', background: '#0d0d0d' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px' }}>
          <SectionHeader
            label="— FAQ"
            title='Pertanyaan yang <span class="text-gold-gradient">Sering Ditanyakan</span>'
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
            {faqs.map(faq => (
              <AccordionItem
                key={faq.id}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFaq === faq.id}
                onToggle={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
              />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <p style={{ color: '#6b6b6b', marginBottom: '24px' }}>
              Masih ada pertanyaan lain?
            </p>
            <a href={`https://wa.me/6281234567890`} target="_blank" rel="noopener noreferrer">
              <button className="btn-gold">
                <span>Chat via WhatsApp</span>
              </button>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
