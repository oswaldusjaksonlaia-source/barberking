'use client'

import { useState, useEffect } from 'react'
import { timeSlots } from '@/data'
import { ServiceCard, BarberCard } from '@/components/ui'
import { bookingsAPI, authAPI, servicesAPI, barbersAPI } from '@/lib/apiClient'

const STEPS = [
  { id: 1, label: 'Layanan', icon: '✂' },
  { id: 2, label: 'Barber', icon: '👤' },
  { id: 3, label: 'Jadwal', icon: '📅' },
  { id: 4, label: 'Konfirmasi', icon: '✓' },
]

function getTodayStr() {
  return new Date().toISOString().split('T')[0]
}

function getNext14Days() {
const [servicesList, setServicesList] = useState([])
  const [barbersList, setBarbersList] = useState([])

  useEffect(() => {
    servicesAPI.getAll().then(d => setServicesList(d.services)).catch(() => {})
    barbersAPI.getAll().then(d => setBarbersList(d.barbers)).catch(() => {})
  }, [])
  const days = []
  const today = new Date()
  for (let i = 0; i < 14; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    days.push(d)
  }
  return days
}

function formatPrice(p) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', minimumFractionDigits: 0,
  }).format(p)
}

export default function BookingPage() {
  const [step, setStep] = useState(1)
  const [selectedService, setSelectedService] = useState(null)
  const [selectedBarber, setSelectedBarber] = useState(null)
  const [selectedDate, setSelectedDate] = useState(getTodayStr())
  const [selectedTime, setSelectedTime] = useState(null)
  const [form, setForm] = useState({ name: '', phone: '', notes: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})
    const [servicesList, setServicesList] = useState([])
    const [barbersList, setBarbersList] = useState([])

    const days = getNext14Days()

    useEffect(() => {
      servicesAPI.getAll().then(d => setServicesList(d.services)).catch(() => {})
      barbersAPI.getAll().then(d => setBarbersList(d.barbers)).catch(() => {})
    }, [])

  const handleNext = () => {
    if (step === 1 && !selectedService) return
    if (step === 2 && !selectedBarber) return
    if (step === 3 && (!selectedDate || !selectedTime)) return
    setStep(s => s + 1)
  }

  const validateForm = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Nama wajib diisi'
    if (!form.phone.trim()) errs.phone = 'Nomor telepon wajib diisi'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

const handleSubmit = async () => {
  if (!validateForm()) return

  try {
    // Login otomatis sebagai customer demo
    const loginResult = await authAPI.login({
      user: { email: "budi@gmail.com", password: "Customer123!" }
    })
    localStorage.setItem("auth_token", loginResult.token)

    // Kirim booking ke Rails API
    const result = await bookingsAPI.create({
      service_id:   selectedService.id,
      barber_id:    selectedBarber.id,
      booking_date: selectedDate,
      booking_time: selectedTime + ":00",
      notes:        form.notes || "",
    })

    console.log("Booking tersimpan:", result.booking)
    setSubmitted(true)

  } catch (err) {
    console.error("Error:", err)
    const errorMsg = err.errors ? err.errors.join(", ") : err.error || "Coba lagi"
    alert("Gagal menyimpan booking: " + errorMsg)
  }
}

  if (submitted) {
    return (
      <div style={{
        minHeight: '100vh', paddingTop: '140px', paddingBottom: '100px',
        background: '#0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{ maxWidth: '560px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          <div style={{
            width: '80px', height: '80px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #c9a84c, #e2c47a)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 32px', fontSize: '2rem',
          }}>✓</div>
          <h2 style={{
            fontFamily: 'var(--font-playfair)', fontSize: '2.5rem',
            fontWeight: 700, color: '#e8e8e8', marginBottom: '16px',
          }}>
            Booking <span className="text-gold-gradient">Berhasil!</span>
          </h2>
          <p style={{ color: '#6b6b6b', lineHeight: 1.8, marginBottom: '40px' }}>
            Terima kasih, <strong style={{ color: '#e8e8e8' }}>{form.name}</strong>.
            Reservasi Anda telah dikonfirmasi.
          </p>
          <div style={{
            background: 'linear-gradient(145deg, #1e1e1e, #141414)',
            border: '1px solid rgba(201,168,76,0.2)',
            padding: '32px', textAlign: 'left', marginBottom: '32px',
          }}>
            {[
              { label: 'Layanan', value: selectedService?.name },
              { label: 'Barber', value: selectedBarber?.name },
              { label: 'Tanggal', value: selectedDate },
              { label: 'Waktu', value: selectedTime },
              { label: 'Total', value: formatPrice(selectedService?.price || 0) },
            ].map(item => (
              <div key={item.label} style={{
                display: 'flex', justifyContent: 'space-between',
                padding: '10px 0', borderBottom: '1px solid rgba(61,61,61,0.3)',
              }}>
                <span style={{ color: '#6b6b6b', fontSize: '0.85rem' }}>{item.label}</span>
                <span style={{
                  color: item.label === 'Total' ? '#c9a84c' : '#e8e8e8',
                  fontWeight: item.label === 'Total' ? 700 : 400,
                }}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>
          <button className="btn-gold" onClick={() => {
            setSubmitted(false); setStep(1)
            setSelectedService(null); setSelectedBarber(null); setSelectedTime(null)
            setForm({ name: '', phone: '', notes: '' })
          }}>
            <span>Buat Booking Baru</span>
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Header */}
      <section style={{
        paddingTop: '140px', paddingBottom: '60px',
        background: '#0d0d0d', textAlign: 'center',
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px' }}>
          <div className="section-label" style={{ marginBottom: '16px' }}>— Reservasi Online</div>
          <h1 style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            fontWeight: 700, color: '#e8e8e8', marginBottom: '16px',
          }}>
            Book <span className="text-gold-gradient">Jadwal</span> Anda
          </h1>
        </div>
      </section>

      {/* Step Indicator */}
      <div style={{
        background: '#0a0a0a', borderBottom: '1px solid rgba(61,61,61,0.4)',
        padding: '24px 0', position: 'sticky', top: '72px', zIndex: 100,
      }}>
        <div style={{
          maxWidth: '800px', margin: '0 auto', padding: '0 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {STEPS.map((s, i) => (
            <div key={s.id} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '50%',
                  background: step > s.id
                    ? 'linear-gradient(135deg, #c9a84c, #e2c47a)'
                    : step === s.id ? 'rgba(201,168,76,0.15)' : '#141414',
                  border: `1px solid ${step >= s.id ? 'rgba(201,168,76,0.6)' : 'rgba(61,61,61,0.5)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: step > s.id ? '#0a0a0a' : step === s.id ? '#c9a84c' : '#3d3d3d',
                  fontWeight: 700, transition: 'all 0.3s ease',
                }}>
                  {step > s.id ? '✓' : s.icon}
                </div>
                <span style={{
                  fontFamily: 'var(--font-dm-mono)', fontSize: '0.55rem',
                  letterSpacing: '0.2em', textTransform: 'uppercase',
                  color: step >= s.id ? '#c9a84c' : '#3d3d3d',
                }}>
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{
                  width: '60px', height: '1px',
                  background: step > s.id ? 'rgba(201,168,76,0.5)' : 'rgba(61,61,61,0.4)',
                  margin: '0 8px', marginBottom: '18px',
                }} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <section style={{ padding: '60px 0 100px', background: '#0a0a0a' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>

          {/* Step 1: Service */}
          {step === 1 && (
            <div>
              <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.8rem', color: '#e8e8e8', marginBottom: '8px' }}>
                Pilih Layanan
              </h2>
              <p style={{ color: '#6b6b6b', marginBottom: '32px', fontSize: '0.9rem' }}>
                Pilih satu layanan yang Anda inginkan.
              </p>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: '16px',
              }}>
                {servicesList.map(s => (
                  <ServiceCard key={s.id} service={s}
                    selected={selectedService?.id === s.id}
                    onSelect={setSelectedService} />
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Barber */}
          {step === 2 && (
            <div>
              <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.8rem', color: '#e8e8e8', marginBottom: '8px' }}>
                Pilih Barber
              </h2>
              <p style={{ color: '#6b6b6b', marginBottom: '32px', fontSize: '0.9rem' }}>
                Pilih barber favorit Anda.
              </p>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                gap: '16px',
              }}>
                {barbersList.map(b => (
                  <BarberCard key={b.id} barber={b}
                    selected={selectedBarber?.id === b.id}
                    onSelect={setSelectedBarber} />
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Date & Time */}
          {step === 3 && (
            <div>
              <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.8rem', color: '#e8e8e8', marginBottom: '8px' }}>
                Pilih Tanggal & Waktu
              </h2>
              <p style={{ color: '#6b6b6b', marginBottom: '32px', fontSize: '0.9rem' }}>
                Pilih tanggal dan slot waktu yang tersedia.
              </p>

              <div className="section-label" style={{ marginBottom: '16px' }}>Tanggal</div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '40px' }}>
                {days.map(d => {
                  const dStr = d.toISOString().split('T')[0]
                  const isSelected = selectedDate === dStr
                  const isToday = dStr === getTodayStr()
                  return (
                    <button key={dStr} onClick={() => { setSelectedDate(dStr); setSelectedTime(null) }}
                      style={{
                        background: isSelected ? 'rgba(201,168,76,0.15)' : '#141414',
                        border: `1px solid ${isSelected ? 'rgba(201,168,76,0.6)' : 'rgba(61,61,61,0.5)'}`,
                        color: isSelected ? '#c9a84c' : '#a8a8a8',
                        padding: '10px 14px', cursor: 'pointer',
                        fontFamily: 'var(--font-dm-mono)', fontSize: '0.7rem',
                        textAlign: 'center', minWidth: '70px',
                      }}>
                      <div>{isToday ? 'Hari ini' : d.toLocaleDateString('id-ID', { weekday: 'short' })}</div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>{d.getDate()}</div>
                    </button>
                  )
                })}
              </div>

              <div className="section-label" style={{ marginBottom: '16px' }}>Waktu</div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {timeSlots.map(slot => {
                  const isSelected = selectedTime === slot
                  return (
                    <button key={slot} onClick={() => setSelectedTime(slot)} style={{
                      background: isSelected ? 'rgba(201,168,76,0.15)' : '#141414',
                      border: `1px solid ${isSelected ? 'rgba(201,168,76,0.6)' : 'rgba(61,61,61,0.5)'}`,
                      color: isSelected ? '#c9a84c' : '#a8a8a8',
                      padding: '10px 14px', cursor: 'pointer',
                      fontFamily: 'var(--font-dm-mono)', fontSize: '0.75rem',
                    }}>
                      {slot}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Step 4: Konfirmasi */}
          {step === 4 && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.8rem', color: '#e8e8e8', marginBottom: '32px' }}>
                  Data Diri
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <label style={{
                      display: 'block', fontFamily: 'var(--font-dm-mono)',
                      fontSize: '0.6rem', letterSpacing: '0.2em', color: '#6b6b6b',
                      textTransform: 'uppercase', marginBottom: '8px',
                    }}>Nama Lengkap *</label>
                    <input type="text" className="input-dark" placeholder="Nama lengkap Anda"
                      value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                    {errors.name && <p style={{ color: '#c0392b', fontSize: '0.75rem', marginTop: '4px' }}>{errors.name}</p>}
                  </div>
                  <div>
                    <label style={{
                      display: 'block', fontFamily: 'var(--font-dm-mono)',
                      fontSize: '0.6rem', letterSpacing: '0.2em', color: '#6b6b6b',
                      textTransform: 'uppercase', marginBottom: '8px',
                    }}>Nomor Telepon *</label>
                    <input type="tel" className="input-dark" placeholder="+62 812 3456 7890"
                      value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                    {errors.phone && <p style={{ color: '#c0392b', fontSize: '0.75rem', marginTop: '4px' }}>{errors.phone}</p>}
                  </div>
                  <div>
                    <label style={{
                      display: 'block', fontFamily: 'var(--font-dm-mono)',
                      fontSize: '0.6rem', letterSpacing: '0.2em', color: '#6b6b6b',
                      textTransform: 'uppercase', marginBottom: '8px',
                    }}>Catatan (opsional)</label>
                    <textarea className="input-dark" rows={4}
                      placeholder="Referensi gaya, permintaan khusus..."
                      value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                      style={{ resize: 'vertical' }} />
                  </div>
                </div>
              </div>

              <div>
                <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.3rem', color: '#e8e8e8', marginBottom: '24px' }}>
                  Ringkasan Booking
                </h3>
                <div style={{
                  background: 'linear-gradient(145deg, #1e1e1e, #141414)',
                  border: '1px solid rgba(61,61,61,0.5)', padding: '28px',
                }}>
                  {[
                    { label: 'Layanan', value: selectedService?.name, sub: `${selectedService?.duration} menit` },
                    { label: 'Barber', value: selectedBarber?.name, sub: selectedBarber?.role },
                    { label: 'Tanggal', value: selectedDate },
                    { label: 'Waktu', value: selectedTime },
                  ].map(item => (
                    <div key={item.label} style={{
                      paddingBottom: '16px', marginBottom: '16px',
                      borderBottom: '1px solid rgba(61,61,61,0.3)',
                    }}>
                      <div style={{
                        fontFamily: 'var(--font-dm-mono)', fontSize: '0.6rem',
                        letterSpacing: '0.2em', color: '#6b6b6b', textTransform: 'uppercase', marginBottom: '4px',
                      }}>{item.label}</div>
                      <div style={{ color: '#e8e8e8', fontSize: '0.9rem' }}>{item.value}</div>
                      {item.sub && <div style={{ color: '#6b6b6b', fontSize: '0.75rem' }}>{item.sub}</div>}
                    </div>
                  ))}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#6b6b6b', fontSize: '0.75rem' }}>Total</span>
                    <span className="text-gold-gradient" style={{
                      fontFamily: 'var(--font-playfair)', fontSize: '1.5rem', fontWeight: 700,
                    }}>
                      {formatPrice(selectedService?.price || 0)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            marginTop: '60px', paddingTop: '32px', borderTop: '1px solid rgba(61,61,61,0.4)',
          }}>
            <button onClick={() => setStep(s => s - 1)} className="btn-outline"
              style={{ visibility: step > 1 ? 'visible' : 'hidden' }}>
              ← Kembali
            </button>
            <span style={{ fontFamily: 'var(--font-dm-mono)', fontSize: '0.6rem', color: '#3d3d3d' }}>
              {step} / {STEPS.length}
            </span>
            {step < 4 ? (
              <button onClick={handleNext} className="btn-gold" style={{
                opacity: (step === 1 && !selectedService) || (step === 2 && !selectedBarber) ||
                  (step === 3 && (!selectedDate || !selectedTime)) ? 0.4 : 1,
              }}>
                <span>Lanjut →</span>
              </button>
            ) : (
              <button onClick={handleSubmit} className="btn-gold">
                <span>Konfirmasi Booking</span>
              </button>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
