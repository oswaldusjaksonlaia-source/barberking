'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { siteConfig } from '@/data'


const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/booking', label: 'Booking' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const [user, setUser] = useState(null)

  useEffect(() => {
    const stored = localStorage.getItem('auth_user')
    if (stored) setUser(JSON.parse(stored))
  }, [pathname])

  const handleLogout = () => {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
    setUser(null)
  }
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  return (
    <>
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: scrolled ? '12px 0' : '24px 0',
        transition: 'all 0.4s ease',
        background: scrolled ? 'rgba(10,10,10,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(61,61,61,0.4)' : '1px solid transparent',
      }}>
        <nav style={{
          maxWidth: '1200px', margin: '0 auto', padding: '0 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '1.4rem' }}>✂</span>
              <div>
                <div className="text-gold-gradient" style={{
                  fontFamily: 'var(--font-playfair)', fontWeight: 700,
                  fontSize: '1.1rem', letterSpacing: '0.1em',
                }}>
                  {siteConfig.name}
                </div>
                <div style={{
                  fontFamily: 'var(--font-dm-mono)', fontSize: '0.45rem',
                  letterSpacing: '0.3em', color: '#6b6b6b', textTransform: 'uppercase',
                }}>
                  BARBERSHOP · JAKARTA
                </div>
              </div>
            </div>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} style={{
                fontFamily: 'var(--font-jost)', fontSize: '0.78rem', fontWeight: 500,
                letterSpacing: '0.12em', textTransform: 'uppercase', textDecoration: 'none',
                color: pathname === link.href ? '#c9a84c' : '#a8a8a8',
                transition: 'color 0.2s ease',
              }}>
                {link.label}
              </Link>
            ))}
          {user ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ color: '#c9a84c', fontSize: '0.8rem', fontFamily: 'var(--font-dm-mono)' }}>
            Hi, {user.name.split(' ')[0]}
          </span>
          <button onClick={handleLogout} className="btn-outline" style={{ padding: '8px 16px' }}>
            Keluar
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', gap: '12px' }}>
          <Link href="/login">
            <button className="btn-outline" style={{ padding: '10px 20px' }}>Masuk</button>
          </Link>
          <Link href="/booking">
            <button className="btn-gold"><span>Book Now</span></button>
          </Link>
        </div>
      )}
          </div>
        </nav>
      </header>
    </>
  )
}
