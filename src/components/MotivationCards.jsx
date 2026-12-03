import React, { useRef } from 'react'
import { MOTIVATION_CARDS } from '../data/bloodData'
import MobileCarouselNav from './MobileCarouselNav'

export default function MotivationCards() {
  const trackRef = useRef(null)
  return (
    <section id="motivacion" className="section-beige" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Cabecera de sección: 4 tarjetas animadas para motivar a donar */}
        <div className="section-header">
          <div className="section-badge">MOTIVACIÓN ACTIVA</div>
          <h2 className="section-title">4 PODEROSAS RAZONES PARA DONAR HOY</h2>
          <p className="section-subtitle">
            Cada vez que decides extender tu brazo, desencadenas una cadena biológica y humana irrepetible.
          </p>
        </div>

        {/* 4 Tarjetas Animadas e Interactivas con microinteracciones */}
        <div
          ref={trackRef}
          className="responsive-grid-cards mobile-carousel-track"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '28px'
          }}
        >
          {MOTIVATION_CARDS.map((card, idx) => (
            <div 
              key={card.id}
              className="card-white"
              style={{
                borderRadius: '24px',
                padding: '36px 28px',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)'
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(193, 39, 45, 0.2)'
                e.currentTarget.style.borderColor = 'var(--color-blood-red)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)'
                e.currentTarget.style.boxShadow = 'var(--shadow-card)'
                e.currentTarget.style.borderColor = 'var(--color-border)'
              }}
            >
              {/* Badge superior */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px'
              }}>
                <span style={{
                  backgroundColor: 'rgba(92, 10, 26, 0.08)',
                  color: 'var(--color-wine-red)',
                  fontWeight: 700,
                  fontSize: '0.78rem',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  letterSpacing: '0.04em'
                }}>
                  {card.badge}
                </span>

                <span style={{
                  fontSize: '1.25rem',
                  fontWeight: 900,
                  color: 'var(--color-blood-red)',
                  opacity: 0.4
                }}>
                  0{card.id}
                </span>
              </div>

              {/* Icono animado */}
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '18px',
                background: 'linear-gradient(135deg, var(--color-blood-red) 0%, var(--color-wine-red) 100%)',
                color: 'var(--color-white)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '22px',
                boxShadow: '0 8px 18px rgba(193, 39, 45, 0.3)'
              }}>
                {card.id === 1 && (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                )}
                {card.id === 2 && (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M23 12a11.05 11.05 0 0 0-22 0zm-5 7a16 16 0 0 1-12 0M9 9a3 3 0 0 1 6 0"/>
                  </svg>
                )}
                {card.id === 3 && (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                )}
                {card.id === 4 && (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="7"/>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
                  </svg>
                )}
              </div>

              {/* Título y Subtítulo */}
              <h3 style={{
                fontSize: '1.35rem',
                color: 'var(--color-wine-red)',
                marginBottom: '6px'
              }}>
                {card.title}
              </h3>
              
              <div style={{
                fontSize: '0.86rem',
                color: 'var(--color-blood-red)',
                fontWeight: 700,
                marginBottom: '14px'
              }}>
                {card.subtitle}
              </div>

              {/* Texto explicativo */}
              <p style={{
                fontSize: '0.94rem',
                color: 'var(--color-text)',
                lineHeight: 1.6,
                flexGrow: 1
              }}>
                {card.text}
              </p>

              {/* Barra inferior decorativa */}
              <div style={{
                marginTop: '20px',
                height: '4px',
                borderRadius: '4px',
                background: idx % 2 === 0 
                  ? 'linear-gradient(90deg, var(--color-blood-red), var(--color-wine-red))' 
                  : 'linear-gradient(90deg, var(--color-wine-red), var(--color-blood-red))'
              }} />
            </div>
          ))}
        </div>
        <MobileCarouselNav trackRef={trackRef} itemCount={MOTIVATION_CARDS.length} darkBg={true} />

      </div>
    </section>
  )
}
