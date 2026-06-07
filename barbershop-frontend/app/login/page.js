'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { authAPI } from '@/lib/apiClient'

export default function LoginPage() {
  const router = useRouter()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')

  const validate = () => {
    const errs = {}
    if (!form.email.trim()) errs.email = 'Email wajib diisi'
    if (!form.password.trim()) errs.password = 'Password wajib diisi'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setLoading(true)
    setApiError('')

    try {
      const result = await authAPI.login({
        user: { email: form.email, password: form.password }
      })
      localStorage.setItem('auth_token', result.token)
      localStorage.setItem('auth_user', JSON.stringify(result.user))
      router.push('/booking')
    } catch (err) {
      setApiError(err.error || 'Login gagal, coba lagi')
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
            Masuk ke akun Anda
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

          {/* Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{
                display: 'block', fontFamily: 'var(--font-dm-mono)',
                fontSize: '0.6rem', letterSpacing: '0.2em', color: '#6b6b6b',
                textTransform: 'uppercase', marginBottom: '8px',
              }}>Email</label>
              <input
                type="email"
                className="input-dark"
                placeholder="email@kamu.com"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              />
              {errors.email && (
                <p style={{ color: '#c0392b', fontSize: '0.75rem', marginTop: '4px' }}>
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label style={{
                display: 'block', fontFamily: 'var(--font-dm-mono)',
                fontSize: '0.6rem', letterSpacing: '0.2em', color: '#6b6b6b',
                textTransform: 'uppercase', marginBottom: '8px',
              }}>Password</label>
              <input
                type="password"
                className="input-dark"
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              />
              {errors.password && (
                <p style={{ color: '#c0392b', fontSize: '0.75rem', marginTop: '4px' }}>
                  {errors.password}
                </p>
              )}
            </div>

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
              <span>{loading ? 'Memproses...' : 'Masuk'}</span>
            </button>
          </div>

          {/* Divider */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '16px',
            margin: '24px 0',
          }}>
            <div style={{ flex: 1, height: '1px', background: 'rgba(61,61,61,0.5)' }} />
            <span style={{ color: '#3d3d3d', fontSize: '0.75rem', fontFamily: 'var(--font-dm-mono)' }}>
              atau
            </span>
            <div style={{ flex: 1, height: '1px', background: 'rgba(61,61,61,0.5)' }} />
          </div>

          {/* Register link */}
          <div style={{ textAlign: 'center' }}>
            <span style={{ color: '#6b6b6b', fontSize: '0.85rem' }}>
              Belum punya akun?{' '}
            </span>
            <Link href="/register" style={{
              color: '#c9a84c', textDecoration: 'none',
              fontSize: '0.85rem', fontWeight: 600,
            }}>
              Daftar Sekarang
            </Link>
          </div>
        </div>

        {/* Demo account */}
        <div style={{
          marginTop: '24px', padding: '16px',
          background: 'rgba(201,168,76,0.05)',
          border: '1px solid rgba(201,168,76,0.15)',
          textAlign: 'center',
        }}>
          <div style={{
            fontFamily: 'var(--font-dm-mono)', fontSize: '0.6rem',
            letterSpacing: '0.2em', color: '#c9a84c',
            textTransform: 'uppercase', marginBottom: '8px',
          }}>
            Akun Demo
          </div>
          <p style={{ color: '#6b6b6b', fontSize: '0.8rem' }}>
            Email: budi@gmail.com
          </p>
          <p style={{ color: '#6b6b6b', fontSize: '0.8rem' }}>
            Password: Customer123!
          </p>
        </div>

        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <Link href="/" style={{
            color: '#6b6b6b', fontSize: '0.8rem', textDecoration: 'none',
          }}>
            ← Kembali ke Home
          </Link>
        </div>
      </div>
    </section>
  )
}
