import React, { useState, useEffect } from 'react'

export default function FloatingDonorButton({ onOpenDonorModal }) {
  const [scrollRatio, setScrollRatio] = useState(0)
  const [isScrollingUp, setIsScrollingUp] = useState(false)
  const [lastY, setLastY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const ratio = maxScroll > 0 ? currentY / maxScroll : 0
      
      setScrollRatio(Math.min(1, Math.max(0, ratio)))
      setIsScrollingUp(currentY < lastY)
      setLastY(currentY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastY])

  // Calcular la posición vertical dinámica (sube y baja de acuerdo al scroll):
  // Rango: desde 22% del alto de la ventana (arriba) hasta 82% del alto de la ventana (abajo)
  const dynamicTopPercent = 22 + (scrollRatio * 60)
  const percentage = Math.round(scrollRatio * 100)

  return (
    <div className="floating-donor-wrapper" style={{
      position: 'fixed',
      top: `${dynamicTopPercent}vh`,
      right: '28px',
      zIndex: 9995,
      transition: 'top 0.22s cubic-bezier(0.16, 1, 0.3, 1), transform 0.25s ease',
      transform: isScrollingUp ? 'translateY(-6px) scale(1.02)' : 'translateY(0) scale(1)'
    }}>
      <button
        type="button"
        className="floating-donor-btn"
        onClick={onOpenDonorModal}
        style={{
          background: 'linear-gradient(135deg, #C1272D 0%, #5C0A1A 100%)',
          color: '#FFFFFF',
          fontWeight: 800,
          fontSize: '0.98rem',
          padding: '14px 24px',
          borderRadius: '9999px',
          boxShadow: '0 12px 32px rgba(193, 39, 45, 0.5)',
          border: '2px solid rgba(255, 255, 255, 0.65)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          cursor: 'pointer',
          backdropFilter: 'blur(6px)',
          transition: 'all 0.2s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.06)'
          e.currentTarget.style.boxShadow = '0 16px 40px rgba(193, 39, 45, 0.7)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)'
          e.currentTarget.style.boxShadow = '0 12px 32px rgba(193, 39, 45, 0.5)'
        }}
        aria-label="Quiero ser donante - Abre ventana de registro"
      >
        {/* Indicador de seguimiento vertical con animación de gota */}
        <div style={{ position: 'relative', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Anillo de progreso SVG que sube y baja con el usuario */}
          <svg width="36" height="36" viewBox="0 0 36 36" style={{ position: 'absolute', transform: 'rotate(-90deg)' }}>
            <circle
              cx="18"
              cy="18"
              r="15"
              fill="none"
              stroke="rgba(255, 255, 255, 0.25)"
              strokeWidth="3.2"
            />
            <circle
              cx="18"
              cy="18"
              r="15"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeDasharray="94.2"
              strokeDashoffset={94.2 - (94.2 * percentage) / 100}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 0.15s ease' }}
            />
          </svg>

          {/* Gota de sangre con pulso */}
          <span style={{
            fontSize: '1.1rem',
            lineHeight: 1,
            animation: 'pulseHeart 2s infinite ease-in-out'
          }}>
            🩸
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textAlign: 'left' }}>
          <span className="floating-donor-title" style={{ fontSize: '0.98rem', fontWeight: 800, letterSpacing: '0.01em', lineHeight: 1.1 }}>
            Quiero ser donante
          </span>
          <span className="floating-donor-subtext" style={{ fontSize: '0.72rem', opacity: 0.9, fontWeight: 700 }}>
            {percentage}% leído • {isScrollingUp ? '↑ Subiendo' : '↓ Bajando'}
          </span>
        </div>
      </button>
    </div>
  )
}
