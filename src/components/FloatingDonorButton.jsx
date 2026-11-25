import React, { useState, useEffect } from 'react'

export default function FloatingDonorButton({ onOpenDonorModal }) {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isScrollingUp, setIsScrollingUp] = useState(false)
  const [lastY, setLastY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      const progress = totalScroll > 0 ? Math.round((currentY / totalScroll) * 100) : 0
      
      setScrollProgress(Math.min(100, Math.max(0, progress)))
      setIsScrollingUp(currentY < lastY)
      setLastY(currentY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastY])

  return (
    <div style={{
      position: 'fixed',
      bottom: '28px',
      right: '28px',
      zIndex: 9995,
      transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      transform: isScrollingUp ? 'translateY(-2px)' : 'translateY(0)'
    }}>
      <button
        type="button"
        onClick={onOpenDonorModal}
        style={{
          background: 'linear-gradient(135deg, #C1272D 0%, #5C0A1A 100%)',
          color: '#FFFFFF',
          fontWeight: 800,
          fontSize: '1rem',
          padding: '14px 24px',
          borderRadius: '9999px',
          boxShadow: '0 10px 28px rgba(193, 39, 45, 0.45)',
          border: '2px solid rgba(255, 255, 255, 0.5)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          cursor: 'pointer',
          backdropFilter: 'blur(4px)',
          transition: 'all 0.25s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)'
          e.currentTarget.style.boxShadow = '0 14px 36px rgba(193, 39, 45, 0.65)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)'
          e.currentTarget.style.boxShadow = '0 10px 28px rgba(193, 39, 45, 0.45)'
        }}
        aria-label="Abrir formulario para ser donante"
      >
        {/* Indicador de secuencia circular de scroll + icono de pulso */}
        <div style={{ position: 'relative', width: '34px', height: '34px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Anillo de progreso SVG que sigue la secuencia exacta al subir y bajar */}
          <svg width="34" height="34" viewBox="0 0 36 36" style={{ position: 'absolute', transform: 'rotate(-90deg)' }}>
            <circle
              cx="18"
              cy="18"
              r="15"
              fill="none"
              stroke="rgba(255, 255, 255, 0.25)"
              strokeWidth="3"
            />
            <circle
              cx="18"
              cy="18"
              r="15"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeDasharray="94.2"
              strokeDashoffset={94.2 - (94.2 * scrollProgress) / 100}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 0.15s ease' }}
            />
          </svg>

          {/* Gota con corazón */}
          <span style={{
            fontSize: '1rem',
            lineHeight: 1,
            animation: 'pulseHeart 2.2s infinite ease-in-out'
          }}>
            🩸
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textAlign: 'left' }}>
          <span style={{ fontSize: '0.98rem', fontWeight: 800, letterSpacing: '0.01em', lineHeight: 1.1 }}>
            Quiero ser donante
          </span>
          <span style={{ fontSize: '0.72rem', opacity: 0.85, fontWeight: 600 }}>
            {scrollProgress}% recorrido • Haz clic
          </span>
        </div>
      </button>
    </div>
  )
}
