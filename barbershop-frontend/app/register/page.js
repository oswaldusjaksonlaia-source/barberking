'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { authAPI } from '@/lib/apiClient'

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '', password_confirmation: ''
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Nama wajib diisi'
    if (!form.email.trim()) errs.email = 'Email wajib diisi'
    if (!form.phone.trim()) errs.phone = 'Nomor telepon wajib diisi'
    if (!form.password.trim()) errs.password = 'Password wajib diisi'
    else if (form.password.length < 6) errs.password = 'Password minimal 6 karakter'
    if (form.password !== form.password_confirmation)
      errs.password_confirmation = 'Password tidak sama'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setLoading(true)
    setApiError('')

    try {
      const result = await authAPI.register({
        user: {
          name:                  form.name,
          email:                 form.email,
          phone:                 form.phone,
          password:              form.password,
          password_confirmation: form.password_confirmation,
        }
      })
      localStorage.setItem('auth_token', result.token)
      localStorage.setItem('auth_user', JSON.stringify(result.user))
      router.push('/booking')
    } catch (err) {
      setApiError(
        err.errors ? err.errors.join(', ') : err.error || 'Registrasi gagal'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section style={{
      minHeight: '100vh', background: '#0a0a0a',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px',
    }}>
      <div style={{ width: '100%', maxWidth: '440px' }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>✂</div>
          <div className="text-gold-gradient" style={{
            fontFamily: 'var(--font-playfair)', fontSize: '1.8rem',
            fontWeight: 700, letterSpacing: '0.1em',
          }}>
            OSWAL BARBERSHOP
          </div>
          <div style={{
            fontFamily: 'var(--font-dm-mono)', fontSize: '0.6rem',
            letterSpacing: '0.3em', color: '#6b6b6b',
            textTransform: 'uppercase', marginTop: '6px',
          }}>
            Buat akun baru
          </div>
        </div>

        {/* Card */}
        <div style={{
          background: 'linear-gradient(145deg, #1e1e1e, #141414)',
          border: '1px solid rgba(61,61,61,0.5)',
          padding: '40px',
        }}>

          {/* API Error */}
          {apiError && (
            <div style={{
              background: 'rgba(192,57,43,0.1)',
              border: '1px solid rgba(192,57,43,0.3)',
              color: '#e74c3c', padding: '12px 16px',
              fontSize: '0.85rem', marginBottom: '24px',
              textAlign: 'center',
            }}>
              {apiError}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { key: 'name', label: 'Nama Lengkap', type: 'text', placeholder: 'Nama lengkap kamu' },
              { key: 'email', label: 'Email', type: 'email', placeholder: 'email@kamu.com' },
              { key: 'phone', label: 'Nomor Telepon', type: 'tel', placeholder: '+62 812 3456 7890' },
              { key: 'password', label: 'Password', type: 'password', placeholder: '••••••••' },
              { key: 'password_confirmation', label: 'Konfirmasi Password', type: 'password', placeholder: '••••••••' },
            ].map(field => (
              <div key={field.key}>
                <label style={{
                  display: 'block', fontFamily: 'var(--font-dm-mono)',
                  fontSize: '0.6rem', letterSpacing: '0.2em', color: '#6b6b6b',
                  textTransform: 'uppercase', marginBottom: '8px',
                }}>
                  {field.label}
                </label>
                <input
                  type={field.type}
                  className="input-dark"
                  placeholder={field.placeholder}
                  value={form[field.key]}
                  onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                />
                {errors[field.key] && (
                  <p style={{ color: '#c0392b', fontSize: '0.75rem', marginTop: '4px' }}>
                    {errors[field.key]}
                  </p>
                )}
              </div>
            ))}

            <button
              className="btn-gold"
              onClick={handleSubmit}
              disabled={loading}
              style={{
                width: '100%', marginTop: '8px',
                opacity: loading ? 0.7 : 1,
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
            >
              <span>{loading ? 'Memproses...' : 'Daftar Sekarang'}</span>
            </button>
          </div>

          {/* Divider */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '16px', margin: '24px 0',
          }}>
            <div style={{ flex: 1, height: '1px', background: 'rgba(61,61,61,0.5)' }} />
            <span style={{ color: '#3d3d3d', fontSize: '0.75rem', fontFamily: 'var(--font-dm-mono)' }}>
              atau
            </span>
            <div style={{ flex: 1, height: '1px', background: 'rgba(61,61,61,0.5)' }} />
          </div>

          <div style={{ textAlign: 'center' }}>
            <span style={{ color: '#6b6b6b', fontSize: '0.85rem' }}>
              Sudah punya akun?{' '}
            </span>
            <Link href="/login" style={{
              color: '#c9a84c', textDecoration: 'none',
              fontSize: '0.85rem', fontWeight: 600,
            }}>
              Masuk
            </Link>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <Link href="/" style={{ color: '#6b6b6b', fontSize: '0.8rem', textDecoration: 'none' }}>
            ← Kembali ke Home
          </Link>
        </div>
      </div>
    </section>
  )
}
