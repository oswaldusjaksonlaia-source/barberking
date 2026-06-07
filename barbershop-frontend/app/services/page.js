'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { services } from '@/data'
import { SectionHeader, ServiceCard } from '@/components/ui'

const categories = [
  { id: 'all', label: 'Semua' },
  { id: 'haircut', label: 'Potong Rambut' },
  { id: 'beard', label: 'Jenggot' },
  { id: 'color', label: 'Warna' },
  { id: 'treatment', label: 'Perawatan' },
  { id: 'package', label: 'Paket' },
]

export default function ServicesPage() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [sortBy, setSortBy] = useState('default')

  const filtered = useMemo(() => {
    let result = [...services]
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      )
    }
    if (activeCategory !== 'all') {
      result = result.filter(s => s.category === activeCategory)
    }
    if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price)
    if (sortBy === 'popular') result = result.filter(s => s.popular).concat(result.filter(s => !s.popular))
    return result
  }, [search, activeCategory, sortBy])

  return (
    <>
      {/* Hero */}
      <section style={{
        paddingTop: '140px', paddingBottom: '80px',
        background: '#0d0d0d', textAlign: 'center',
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px' }}>
          <div className="section-label" style={{ marginBottom: '16px' }}>— Katalog Layanan</div>
          <h1 style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 700, color: '#e8e8e8', marginBottom: '20px',
          }}>
            Layanan <span className="text-gold-gradient">Premium</span>
          </h1>
          <p style={{ color: '#6b6b6b', fontSize: '1rem', lineHeight: 1.8 }}>
            Temukan layanan yang paling sesuai untuk Anda.
          </p>
        </div>
      </section>

      {/* Search & Filter */}
      <section style={{
        padding: '32px 0', background: '#0a0a0a',
        borderBottom: '1px solid rgba(61,61,61,0.4)',
        position: 'sticky', top: '72px', zIndex: 100,
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ position: 'relative', marginBottom: '16px' }}>
            <span style={{
              position: 'absolute', left: '18px', top: '50%',
              transform: 'translateY(-50%)', color: '#6b6b6b', pointerEvents: 'none',
            }}>
              🔍
            </span>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Cari layanan... (contoh: fade, jenggot)"
              className="input-dark"
              style={{ paddingLeft: '48px' }}
            />
            {search && (
              <button onClick={() => setSearch('')} style={{
                position: 'absolute', right: '18px', top: '50%',
                transform: 'translateY(-50%)', background: 'none',
                border: 'none', color: '#6b6b6b', cursor: 'pointer', fontSize: '1.2rem',
              }}>×</button>
            )}
          </div>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {categories.map(cat => (
                <button key={cat.id} onClick={() => setActiveCategory(cat.id)} style={{
                  background: activeCategory === cat.id ? 'rgba(201,168,76,0.15)' : 'transparent',
                  border: `1px solid ${activeCategory === cat.id ? 'rgba(201,168,76,0.5)' : 'rgba(61,61,61,0.5)'}`,
                  color: activeCategory === cat.id ? '#c9a84c' : '#6b6b6b',
                  padding: '8px 16px', fontSize: '0.8rem', fontWeight: 500,
                  cursor: 'pointer', transition: 'all 0.2s ease',
                  textTransform: 'uppercase', letterSpacing: '0.08em',
                }}>
                  {cat.label}
                </button>
              ))}
            </div>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{
              background: '#1e1e1e', border: '1px solid rgba(61,61,61,0.5)',
              color: '#a8a8a8', padding: '8px 16px', fontSize: '0.8rem', cursor: 'pointer', outline: 'none',
            }}>
              <option value="default">Urutkan: Default</option>
              <option value="popular">Paling Populer</option>
              <option value="price-asc">Harga: Termurah</option>
              <option value="price-desc">Harga: Termahal</option>
            </select>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section style={{ padding: '60px 0 100px', background: '#0a0a0a' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{
            fontFamily: 'var(--font-dm-mono)', fontSize: '0.65rem',
            color: '#6b6b6b', marginBottom: '32px', letterSpacing: '0.2em', textTransform: 'uppercase',
          }}>
            {filtered.length} layanan ditemukan
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0' }}>
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>✂</div>
              <p style={{ color: '#6b6b6b' }}>Tidak ada layanan yang cocok.</p>
              <button onClick={() => { setSearch(''); setActiveCategory('all') }}
                className="btn-outline" style={{ marginTop: '24px' }}>
                Reset Filter
              </button>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '20px',
            }}>
              {filtered.map(service => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          )}

          <div style={{
            marginTop: '80px', padding: '60px',
            background: 'linear-gradient(145deg, #141414, #1e1e1e)',
            border: '1px solid rgba(61,61,61,0.4)', textAlign: 'center',
          }}>
            <h3 style={{
              fontFamily: 'var(--font-playfair)', fontSize: '2rem',
              fontWeight: 700, color: '#e8e8e8', marginBottom: '16px',
            }}>
              Sudah memilih layanan?
            </h3>
            <p style={{ color: '#6b6b6b', marginBottom: '32px' }}>
              Booking sekarang dan pilih barber serta waktu yang sesuai.
            </p>
            <Link href="/booking">
              <button className="btn-gold"><span>Mulai Booking</span></button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
