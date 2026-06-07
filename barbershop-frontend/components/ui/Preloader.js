'use client'

import { useEffect, useState } from 'react'
import { siteConfig } from '@/data'

export function Preloader() {
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + Math.random() * 15 + 5
      })
    }, 120)

    const timer = setTimeout(() => {
      setFadeOut(true)
      setTimeout(() => setVisible(false), 600)
    }, 1800)

    return () => {
      clearInterval(interval)
      clearTimeout(timer)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      className="preloader"
      style={{
        transition: 'opacity 0.6s ease',
        opacity: fadeOut ? 0 : 1,
      }}
    >
      <div style={{ fontSize: '2.5rem' }}>✂</div>

      <div
        className="text-gold-gradient"
        style={{
          fontFamily: 'var(--font-playfair)',
          fontSize: '1.4rem',
          fontWeight: 700,
          letterSpacing: '0.15em',
        }}
      >
        {siteConfig.name}
      </div>

      <div
        style={{
          fontFamily: 'var(--font-dm-mono)',
          fontSize: '0.6rem',
          letterSpacing: '0.35em',
          textTransform: 'uppercase',
          color: '#6b6b6b',
        }}
      >
        {siteConfig.tagline}
      </div>

      <div style={{ width: '200px' }}>
        <div
          style={{
            height: '1px',
            background: 'rgba(61,61,61,0.6)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              height: '100%',
              width: Math.min(progress, 100) + '%',
              background: 'linear-gradient(90deg, #c9a84c, #e2c47a)',
              transition: 'width 0.15s ease',
            }}
          />
        </div>
        <div
          style={{
            fontFamily: 'var(--font-dm-mono)',
            fontSize: '0.6rem',
            color: '#3d3d3d',
            textAlign: 'right',
            marginTop: '6px',
          }}
        >
          {Math.min(Math.round(progress), 100)}%
        </div>
      </div>
    </div>
  )
}