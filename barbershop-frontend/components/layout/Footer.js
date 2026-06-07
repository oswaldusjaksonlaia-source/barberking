import Link from 'next/link'
import { siteConfig } from '@/data'

export function Footer() {
  return (
    <footer style={{
      background: '#0a0a0a',
      borderTop: '1px solid rgba(61,61,61,0.4)',
      padding: '80px 0 0',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '48px',
          paddingBottom: '60px',
        }}>
          <div>
            <div className="text-gold-gradient" style={{
              fontFamily: 'var(--font-playfair)', fontWeight: 700,
              fontSize: '1.4rem', letterSpacing: '0.1em', marginBottom: '16px',
            }}>
              ✂ {siteConfig.name}
            </div>
            <p style={{ color: '#6b6b6b', fontSize: '0.85rem', lineHeight: 1.8, marginBottom: '24px' }}>
              Premium barbershop di Jakarta Selatan sejak {siteConfig.year}.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                { icon: '📍', text: siteConfig.address },
                { icon: '📞', text: siteConfig.phone },
                { icon: '✉', text: siteConfig.email },
                { icon: '🕐', text: siteConfig.openHours },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '10px' }}>
                  <span style={{ fontSize: '0.75rem', marginTop: '2px' }}>{item.icon}</span>
                  <span style={{ color: '#6b6b6b', fontSize: '0.8rem', lineHeight: 1.6 }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{
              fontFamily: 'var(--font-dm-mono)', fontSize: '0.65rem',
              letterSpacing: '0.3em', textTransform: 'uppercase',
              color: '#c9a84c', marginBottom: '20px',
            }}>
              Layanan
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['Classic Cut', 'Skin Fade', 'Beard Sculpt', 'Royal Shave', 'Head Spa'].map(item => (
                <li key={item}>
                  <Link href="/services" style={{
                    color: '#6b6b6b', textDecoration: 'none', fontSize: '0.85rem',
                    transition: 'color 0.2s ease',
                  }}>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{
              fontFamily: 'var(--font-dm-mono)', fontSize: '0.65rem',
              letterSpacing: '0.3em', textTransform: 'uppercase',
              color: '#c9a84c', marginBottom: '20px',
            }}>
              Informasi
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { label: 'Tentang Kami', href: '/about' },
                { label: 'Gallery', href: '/gallery' },
                { label: 'FAQ', href: '/contact' },
                { label: 'Kontak', href: '/contact' },
              ].map(item => (
                <li key={item.label}>
                  <Link href={item.href} style={{
                    color: '#6b6b6b', textDecoration: 'none', fontSize: '0.85rem',
                  }}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{
              fontFamily: 'var(--font-dm-mono)', fontSize: '0.65rem',
              letterSpacing: '0.3em', textTransform: 'uppercase',
              color: '#c9a84c', marginBottom: '20px',
            }}>
              Reservasi
            </h4>
            <p style={{ color: '#6b6b6b', fontSize: '0.85rem', lineHeight: 1.8, marginBottom: '20px' }}>
              Booking mudah dan cepat secara online.
            </p>
            <Link href="/booking">
              <button className="btn-gold" style={{ width: '100%' }}>
                <span>Book Sekarang</span>
              </button>
            </Link>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid rgba(61,61,61,0.4)',
          padding: '24px 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <span style={{
            fontFamily: 'var(--font-dm-mono)', fontSize: '0.65rem',
            color: '#3d3d3d', letterSpacing: '0.1em',
          }}>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </span>
          <span style={{
            fontFamily: 'var(--font-dm-mono)', fontSize: '0.65rem',
            color: '#3d3d3d', letterSpacing: '0.1em',
          }}>
            {siteConfig.instagram}
          </span>
        </div>
      </div>
    </footer>
  )
}
