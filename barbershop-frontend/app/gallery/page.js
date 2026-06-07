'use client'

import { useState } from 'react'
import { galleryImages } from '@/data'

const categories = [
  { id: 'all', label: 'Semua' },
  { id: 'haircut', label: 'Haircut' },
  { id: 'beard', label: 'Beard' },
  { id: 'shave', label: 'Shave' },
  { id: 'color', label: 'Color' },
  { id: 'interior', label: 'Interior' },
]

export default function GalleryPage() {
  const [active, setActive] = useState('all')
  const [lightbox, setLightbox] = useState(null)

  const filtered = active === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === active)

  return (
    <>
      {/* Hero */}
      <section style={{
        paddingTop: '140px', paddingBottom: '60px',
        background: '#0d0d0d', textAlign: 'center',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', padding: '0 24px' }}>
          <div className="section-label" style={{ marginBottom: '16px' }}>— Karya Kami</div>
          <h1 style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 700, color: '#e8e8e8', marginBottom: '16px',
          }}>
            <span className="text-gold-gradient">Gallery</span>
          </h1>
          <p style={{ color: '#6b6b6b', lineHeight: 1.8 }}>
            Setiap foto adalah bukti dedikasi kami terhadap keahlian dan estetika.
          </p>
        </div>
      </section>

      {/* Filter */}
      <div style={{
        background: '#0a0a0a', borderBottom: '1px solid rgba(61,61,61,0.4)',
        padding: '20px 0', position: 'sticky', top: '72px', zIndex: 100,
      }}>
        <div style={{
          maxWidth: '1200px', margin: '0 auto', padding: '0 24px',
          display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center',
        }}>
          {categories.map(cat => (
            <button key={cat.id} onClick={() => setActive(cat.id)} style={{
              background: active === cat.id ? 'rgba(201,168,76,0.15)' : 'transparent',
              border: `1px solid ${active === cat.id ? 'rgba(201,168,76,0.5)' : 'rgba(61,61,61,0.4)'}`,
              color: active === cat.id ? '#c9a84c' : '#6b6b6b',
              padding: '8px 20px', fontSize: '0.78rem', fontWeight: 500,
              letterSpacing: '0.1em', textTransform: 'uppercase',
              cursor: 'pointer', transition: 'all 0.2s ease',
            }}>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section style={{ padding: '60px 0 100px', background: '#0a0a0a' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '4px',
          }}>
            {filtered.map((img) => (
              <div key={img.id} onClick={() => setLightbox(img)} style={{
                position: 'relative', aspectRatio: '1/1',
                overflow: 'hidden', cursor: 'pointer', background: '#141414',
              }}
                onMouseEnter={e => {
                  e.currentTarget.querySelector('.overlay').style.opacity = '1'
                  e.currentTarget.querySelector('img').style.transform = 'scale(1.05)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.querySelector('.overlay').style.opacity = '0'
                  e.currentTarget.querySelector('img').style.transform = 'scale(1)'
                }}
              >
                <img src={img.src} alt={img.alt} style={{
                  width: '100%', height: '100%', objectFit: 'cover',
                  transition: 'transform 0.5s ease',
                }} />
                <div className="overlay" style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 50%)',
                  opacity: 0, transition: 'opacity 0.3s ease',
                  display: 'flex', flexDirection: 'column',
                  justifyContent: 'flex-end', padding: '20px',
                }}>
                  <p style={{ color: '#e8e8e8', fontSize: '0.85rem', fontStyle: 'italic' }}>
                    {img.caption}
                  </p>
                  <span style={{
                    fontFamily: 'var(--font-dm-mono)', fontSize: '0.6rem',
                    letterSpacing: '0.2em', color: '#c9a84c',
                    textTransform: 'uppercase', marginTop: '4px',
                  }}>
                    {img.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{
          position: 'fixed', inset: 0, zIndex: 9000,
          background: 'rgba(0,0,0,0.95)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '24px',
        }}>
          <button onClick={() => setLightbox(null)} style={{
            position: 'absolute', top: '24px', right: '24px',
            background: 'none', border: 'none', color: '#e8e8e8',
            fontSize: '2.5rem', cursor: 'pointer', lineHeight: 1,
          }}>×</button>
          <div onClick={e => e.stopPropagation()} style={{ maxWidth: '800px', width: '100%' }}>
            <img src={lightbox.src} alt={lightbox.alt} style={{
              width: '100%', maxHeight: '80vh', objectFit: 'contain',
            }} />
            <p style={{
              color: '#6b6b6b', textAlign: 'center', marginTop: '16px',
              fontStyle: 'italic', fontSize: '0.9rem',
            }}>
              {lightbox.caption}
            </p>
          </div>
        </div>
      )}
    </>
  )
}
