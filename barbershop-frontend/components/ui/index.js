'use client'

import { useState } from 'react'

export function SectionHeader({ label, title, subtitle, center = true }) {
  return (
    <div style={{ textAlign: center ? 'center' : 'left', marginBottom: '60px' }}>
      {label && (
        <div className="section-label" style={{ marginBottom: '12px' }}>{label}</div>
      )}
      <h2 style={{
        fontFamily: 'var(--font-playfair)',
        fontSize: 'clamp(2rem, 4vw, 3rem)',
        fontWeight: 700, color: '#e8e8e8', lineHeight: 1.2,
        marginBottom: subtitle ? '16px' : 0,
      }}
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {subtitle && (
        <p style={{
          color: '#6b6b6b', fontSize: '1rem', lineHeight: 1.8,
          maxWidth: '600px', margin: center ? '0 auto' : '0',
        }}>
          {subtitle}
        </p>
      )}
    </div>
  )
}

export function ServiceCard({ service, onSelect, selected }) {
  const formatPrice = (p) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(p)

  return (
    <div
      className="card-hover"
      onClick={() => onSelect && onSelect(service)}
      style={{
        background: selected ? 'rgba(201,168,76,0.08)' : 'linear-gradient(145deg, #1e1e1e 0%, #141414 100%)',
        border: `1px solid ${selected ? 'rgba(201,168,76,0.5)' : 'rgba(61,61,61,0.5)'}`,
        padding: '28px',
        cursor: onSelect ? 'pointer' : 'default',
        transition: 'all 0.3s ease',
        position: 'relative',
      }}
    >
      {service.popular && (
        <div style={{
          position: 'absolute', top: '16px', right: '16px',
          background: 'linear-gradient(135deg, #c9a84c, #e2c47a)',
          color: '#0a0a0a', fontFamily: 'var(--font-dm-mono)',
          fontSize: '0.55rem', letterSpacing: '0.2em',
          padding: '3px 8px', textTransform: 'uppercase',
        }}>
          Popular
        </div>
      )}
      <h3 style={{
        fontFamily: 'var(--font-playfair)', fontSize: '1.2rem',
        fontWeight: 600, color: '#e8e8e8', marginBottom: '12px',
      }}>
        {service.name}
      </h3>
      <p style={{ color: '#6b6b6b', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '20px' }}>
        {service.description}
      </p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="text-gold-gradient" style={{
          fontFamily: 'var(--font-playfair)', fontSize: '1.3rem', fontWeight: 700,
        }}>
          {formatPrice(service.price)}
        </span>
        <span style={{
          fontFamily: 'var(--font-dm-mono)', fontSize: '0.65rem',
          color: '#6b6b6b', letterSpacing: '0.1em',
        }}>
          {service.duration} mnt
        </span>
      </div>
    </div>
  )
}

export function BarberCard({ barber, onSelect, selected }) {
  return (
    <div
      className="card-hover"
      onClick={() => onSelect && barber.available && onSelect(barber)}
      style={{
        background: selected ? 'rgba(201,168,76,0.08)' : 'linear-gradient(145deg, #1e1e1e 0%, #141414 100%)',
        border: `1px solid ${selected ? 'rgba(201,168,76,0.5)' : 'rgba(61,61,61,0.5)'}`,
        padding: '24px', cursor: onSelect && barber.available ? 'pointer' : 'default',
        transition: 'all 0.3s ease', opacity: !barber.available ? 0.5 : 1,
        position: 'relative', textAlign: 'center',
      }}
    >
      {!barber.available && (
        <div style={{
          position: 'absolute', top: '12px', right: '12px',
          background: 'rgba(61,61,61,0.8)', color: '#6b6b6b',
          fontFamily: 'var(--font-dm-mono)', fontSize: '0.55rem',
          letterSpacing: '0.2em', padding: '3px 8px', textTransform: 'uppercase',
        }}>
          Tidak Tersedia
        </div>
      )}
      <div style={{
        width: '72px', height: '72px', borderRadius: '50%',
        overflow: 'hidden', margin: '0 auto 16px',
        border: selected ? '2px solid #c9a84c' : '2px solid rgba(61,61,61,0.5)',
      }}>
       <img src={barber.image || barber.image_url} alt={barber.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <h3 style={{
        fontFamily: 'var(--font-playfair)', fontSize: '1.05rem',
        fontWeight: 600, color: '#e8e8e8', marginBottom: '4px',
      }}>
        {barber.name}
      </h3>
      <div style={{
        fontFamily: 'var(--font-dm-mono)', fontSize: '0.6rem',
        letterSpacing: '0.2em', color: '#c9a84c',
        textTransform: 'uppercase', marginBottom: '8px',
      }}>
        {barber.role}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '4px' }}>
        <span className="star" style={{ fontSize: '0.75rem' }}>★</span>
        <span style={{ color: '#a8a8a8', fontSize: '0.8rem' }}>{barber.rating}</span>
        <span style={{ color: '#3d3d3d', fontSize: '0.75rem' }}>({barber.reviewCount})</span>
      </div>
    </div>
  )
}

export function TestimonialCard({ testimonial }) {
  return (
    <div style={{
      background: 'linear-gradient(145deg, #1e1e1e 0%, #141414 100%)',
      border: '1px solid rgba(61,61,61,0.5)', padding: '32px', position: 'relative',
    }}>
      <div style={{
        position: 'absolute', top: '20px', right: '24px',
        fontFamily: 'var(--font-playfair)', fontSize: '4rem',
        lineHeight: 1, color: 'rgba(201,168,76,0.1)', userSelect: 'none',
      }}>
        "
      </div>
      <div style={{ display: 'flex', gap: '2px', marginBottom: '16px' }}>
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <span key={i} className="star" style={{ fontSize: '0.85rem' }}>★</span>
        ))}
      </div>
      <p style={{
        color: '#a8a8a8', fontSize: '0.9rem', lineHeight: 1.8,
        marginBottom: '24px', fontStyle: 'italic',
      }}>
        "{testimonial.comment}"
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <img src={testimonial.avatar} alt={testimonial.name}
          style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover' }} />
        <div>
          <div style={{ color: '#e8e8e8', fontWeight: 600, fontSize: '0.9rem' }}>{testimonial.name}</div>
          <div style={{ color: '#6b6b6b', fontSize: '0.75rem' }}>{testimonial.role}</div>
        </div>
        <div style={{ marginLeft: 'auto' }}>
          <div style={{
            fontFamily: 'var(--font-dm-mono)', fontSize: '0.6rem',
            color: '#c9a84c', letterSpacing: '0.1em',
          }}>
            {testimonial.service}
          </div>
        </div>
      </div>
    </div>
  )
}

export function AccordionItem({ question, answer, isOpen, onToggle }) {
  return (
    <div style={{
      border: '1px solid rgba(61,61,61,0.5)', overflow: 'hidden',
      borderColor: isOpen ? 'rgba(201,168,76,0.3)' : 'rgba(61,61,61,0.5)',
    }}>
      <button onClick={onToggle} style={{
        width: '100%', textAlign: 'left',
        background: isOpen ? 'rgba(201,168,76,0.05)' : 'transparent',
        border: 'none', padding: '20px 24px', cursor: 'pointer',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px',
      }}>
        <span style={{
          color: isOpen ? '#e8e8e8' : '#a8a8a8', fontWeight: 500, fontSize: '0.95rem',
        }}>
          {question}
        </span>
        <span style={{
          color: '#c9a84c', fontSize: '1.2rem', flexShrink: 0,
          transition: 'transform 0.3s ease',
          transform: isOpen ? 'rotate(45deg)' : 'rotate(0)',
        }}>
          +
        </span>
      </button>
      <div style={{
        maxHeight: isOpen ? '300px' : '0',
        overflow: 'hidden', transition: 'max-height 0.35s ease',
      }}>
        <p style={{ padding: '0 24px 20px', color: '#6b6b6b', fontSize: '0.9rem', lineHeight: 1.8 }}>
          {answer}
        </p>
      </div>
    </div>
  )
}
