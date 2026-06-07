import Link from 'next/link'
import { services, barbers, testimonials, stats, marqueeText } from '@/data'
import { SectionHeader, ServiceCard, BarberCard, TestimonialCard } from '@/components/ui'

export const metadata = {
  title: 'Home — Barbershop Premium Jakarta Selatan',
  description: 'Blades & Co. adalah barbershop premium di Jakarta Selatan.',
}

export default function HomePage() {
  const featuredServices = services.filter(s => s.popular).slice(0, 4)
  const featuredBarbers = barbers.filter(b => b.available)
  const featuredTestimonials = testimonials.slice(0, 3)
  const marqueeItems = [...marqueeText, ...marqueeText]

  return (
    <>
      {/* HERO */}
      <section style={{
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #0a0a0a 0%, #141414 60%, #0d0d0d 100%)',
        display: 'flex', alignItems: 'center',
        position: 'relative', overflow: 'hidden', paddingTop: '80px',
      }}>
        <div style={{
          maxWidth: '1200px', margin: '0 auto', padding: '60px 24px', width: '100%',
        }}>
          <div className="section-label animate-fade-in stagger-1" style={{ marginBottom: '24px' }}>
            — Barbershop Premium Jakarta
          </div>
          <h1 className="animate-fade-up stagger-2" style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: 'clamp(2.8rem, 5vw, 5rem)',
            fontWeight: 900, lineHeight: 1.1, color: '#e8e8e8', marginBottom: '24px',
          }}>
            The Art of{' '}
            <span className="text-gold-gradient">the Perfect</span>{' '}
            Cut
          </h1>
          <p className="animate-fade-up stagger-3" style={{
            color: '#6b6b6b', fontSize: '1.05rem', lineHeight: 1.9,
            maxWidth: '480px', marginBottom: '40px',
          }}>
            Kami percaya bahwa tampilan yang baik adalah investasi. Dengan barber berpengalaman
            dan produk premium, setiap kunjungan adalah pengalaman tak terlupakan.
          </p>
          <div className="animate-fade-up stagger-4" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Link href="/booking">
              <button className="btn-gold"><span>Book Sekarang</span></button>
            </Link>
            <Link href="/services">
              <button className="btn-outline">Lihat Layanan</button>
            </Link>
          </div>

          {/* Stats */}
          <div className="animate-fade-up stagger-5" style={{
            display: 'flex', gap: '40px', marginTop: '60px',
            paddingTop: '40px', borderTop: '1px solid rgba(61,61,61,0.4)', flexWrap: 'wrap',
          }}>
            {stats.map(stat => (
              <div key={stat.label}>
                <div className="text-gold-gradient" style={{
                  fontFamily: 'var(--font-playfair)', fontSize: '2rem', fontWeight: 700,
                }}>
                  {stat.value}{stat.suffix}
                </div>
                <div style={{
                  fontFamily: 'var(--font-dm-mono)', fontSize: '0.6rem',
                  color: '#6b6b6b', letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: '4px',
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div style={{
        borderTop: '1px solid rgba(61,61,61,0.4)',
        borderBottom: '1px solid rgba(61,61,61,0.4)',
        background: '#0a0a0a', overflow: 'hidden', padding: '16px 0',
      }}>
        <div style={{
          display: 'flex', animation: 'marquee 25s linear infinite', width: 'max-content',
        }}>
          {marqueeItems.map((text, i) => (
            <span key={i} style={{
              fontFamily: 'var(--font-dm-mono)', fontSize: '0.65rem',
              letterSpacing: '0.35em', textTransform: 'uppercase',
              color: i % 2 === 0 ? '#3d3d3d' : '#c9a84c', padding: '0 32px', whiteSpace: 'nowrap',
            }}>
              {text}
            </span>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <section style={{ padding: '100px 0', background: '#0d0d0d' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <SectionHeader
            label="— Layanan Kami"
            title='Pilihan <span class="text-gold-gradient">Layanan</span> Terbaik'
            subtitle="Dari potongan klasik hingga perawatan premium."
          />
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '20px',
          }}>
            {featuredServices.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link href="/services">
              <button className="btn-outline">Lihat Semua Layanan</button>
            </Link>
          </div>
        </div>
      </section>

      {/* BARBERS */}
      <section style={{ padding: '100px 0', background: '#0a0a0a' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <SectionHeader
            label="— Tim Kami"
            title='Bertemu dengan <span class="text-gold-gradient">Barber</span> Kami'
            subtitle="Setiap barber adalah seniman yang berdedikasi."
          />
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '20px',
          }}>
            {featuredBarbers.map(barber => (
              <BarberCard key={barber.id} barber={barber} />
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: '100px 0', background: '#0d0d0d' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <SectionHeader
            label="— Ulasan Pelanggan"
            title='Kata Mereka tentang <span class="text-gold-gradient">Kami</span>'
            subtitle="Kepuasan pelanggan adalah prioritas utama kami."
          />
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '24px',
          }}>
            {featuredTestimonials.map(t => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: '100px 0', background: '#141414',
        borderTop: '1px solid rgba(61,61,61,0.4)', textAlign: 'center',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', padding: '0 24px' }}>
          <h2 style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            fontWeight: 700, color: '#e8e8e8', marginBottom: '20px',
          }}>
            Reservasi Sekarang, Tampil{' '}
            <em className="text-gold-gradient">Percaya Diri</em>
          </h2>
          <p style={{ color: '#6b6b6b', fontSize: '1rem', lineHeight: 1.8, marginBottom: '40px' }}>
            Booking online mudah dan cepat. Pilih layanan, barber, dan waktu yang sesuai jadwal Anda.
          </p>
          <Link href="/booking">
            <button className="btn-gold" style={{ padding: '18px 48px' }}>
              <span>Book Sekarang — Gratis!</span>
            </button>
          </Link>
        </div>
      </section>
    </>
  )
}
