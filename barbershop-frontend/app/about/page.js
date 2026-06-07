import Link from 'next/link'
import { barbers, stats, testimonials } from '@/data'
import { SectionHeader, BarberCard, TestimonialCard } from '@/components/ui'

export const metadata = {
  title: 'Tentang Kami',
  description: 'Kenali lebih dekat Blades & Co. barbershop premium Jakarta Selatan.',
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section style={{
        paddingTop: '140px', paddingBottom: '100px',
        background: 'linear-gradient(180deg, #0d0d0d 0%, #0a0a0a 100%)',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            gap: '80px', alignItems: 'center',
          }}>
            <div>
              <div className="section-label" style={{ marginBottom: '20px' }}>— Tentang Kami</div>
              <h1 style={{
                fontFamily: 'var(--font-playfair)',
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                fontWeight: 700, color: '#e8e8e8', lineHeight: 1.2, marginBottom: '24px',
              }}>
                Bukan Sekadar{' '}
                <span className="text-gold-gradient">Tempat Cukur</span>
              </h1>
              <p style={{ color: '#6b6b6b', fontSize: '1rem', lineHeight: 1.9, marginBottom: '20px' }}>
                Blades & Co. lahir dari keyakinan bahwa grooming adalah seni, bukan rutinitas.
                Didirikan pada 2018 di jantung Jakarta Selatan, kami membangun ruang di mana
                keahlian bertemu kenyamanan.
              </p>
              <p style={{ color: '#6b6b6b', fontSize: '1rem', lineHeight: 1.9, marginBottom: '40px' }}>
                Setiap detail dipilih dengan cermat untuk memberikan pengalaman
                yang melampaui ekspektasi.
              </p>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <Link href="/booking">
                  <button className="btn-gold"><span>Book Sekarang</span></button>
                </Link>
                <Link href="/contact">
                  <button className="btn-outline">Hubungi Kami</button>
                </Link>
              </div>
            </div>

            {/* Stats Grid */}
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr',
              gap: '1px', background: 'rgba(61,61,61,0.3)',
            }}>
              {stats.map(stat => (
                <div key={stat.label} style={{
                  background: '#141414', padding: '40px 32px', textAlign: 'center',
                }}>
                  <div className="text-gold-gradient" style={{
                    fontFamily: 'var(--font-playfair)',
                    fontSize: '3rem', fontWeight: 900, lineHeight: 1, marginBottom: '8px',
                  }}>
                    {stat.value}{stat.suffix}
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-dm-mono)', fontSize: '0.6rem',
                    letterSpacing: '0.25em', color: '#6b6b6b', textTransform: 'uppercase',
                  }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ padding: '100px 0', background: '#0a0a0a' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <SectionHeader
            label="— Nilai Kami"
            title='Yang Membuat Kami <span class="text-gold-gradient">Berbeda</span>'
          />
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '1px', background: 'rgba(61,61,61,0.3)',
          }}>
            {[
              { icon: '✂', title: 'Keahlian', desc: 'Setiap barber telah melalui pelatihan intensif dan memiliki jam terbang ratusan klien.' },
              { icon: '✦', title: 'Premium', desc: 'Kami hanya menggunakan produk pilihan kelas dunia untuk hasil yang optimal.' },
              { icon: '◎', title: 'Konsistensi', desc: 'Datang kapanpun, barber kami selalu siap memberikan hasil terbaik yang konsisten.' },
              { icon: '♦', title: 'Pengalaman', desc: 'Bukan hanya potong rambut — setiap kunjungan adalah ritual yang dirancang penuh perhatian.' },
            ].map(v => (
              <div key={v.title} style={{
                background: '#0a0a0a', padding: '48px 32px', textAlign: 'center',
              }}>
                <div className="text-gold-gradient" style={{ fontSize: '2rem', marginBottom: '20px' }}>
                  {v.icon}
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-playfair)', fontSize: '1.3rem',
                  fontWeight: 600, color: '#e8e8e8', marginBottom: '12px',
                }}>
                  {v.title}
                </h3>
                <p style={{ color: '#6b6b6b', fontSize: '0.85rem', lineHeight: 1.8 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: '100px 0', background: '#0d0d0d' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <SectionHeader
            label="— Tim Barber"
            title='Kenali <span class="text-gold-gradient">Para Ahli</span> Kami'
            subtitle="Barber kami bukan sekadar tukang cukur — mereka adalah seniman."
          />
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '20px',
          }}>
            {barbers.map(barber => (
              <div key={barber.id}>
                <BarberCard barber={barber} />
                <div style={{ marginTop: '16px', padding: '0 4px' }}>
                  <p style={{ color: '#6b6b6b', fontSize: '0.8rem', lineHeight: 1.7 }}>
                    {barber.bio}
                  </p>
                  <div style={{ marginTop: '12px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {barber.specialty.map(s => (
                      <span key={s} style={{
                        background: 'rgba(201,168,76,0.08)',
                        border: '1px solid rgba(201,168,76,0.2)',
                        color: '#c9a84c', padding: '3px 10px',
                        fontFamily: 'var(--font-dm-mono)',
                        fontSize: '0.55rem', letterSpacing: '0.1em',
                      }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '100px 0', background: '#0a0a0a' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <SectionHeader
            label="— Ulasan"
            title='Yang Mereka <span class="text-gold-gradient">Katakan</span>'
          />
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '24px',
          }}>
            {testimonials.map(t => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
