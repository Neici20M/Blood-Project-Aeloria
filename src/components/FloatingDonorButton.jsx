import React, { useState, useEffect } from 'react'

export default function FloatingDonorButton({ onOpenDonorModal }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Aparece cuando el usuario baja más de 180px
      if (window.scrollY > 180) {
        setVisible(true)
      } else {
        setVisible(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!visible) return null

  return (
    <div style={{
      position: 'fixed',
      bottom: '30px',
      right: '30px',
      zIndex: 9990,
      animation: 'floatGentle 0.3s ease'
    }}>
      <button
        type="button"
        onClick={onOpenDonorModal}
        style={{
          background: 'linear-gradient(135deg, #C1272D 0%, #5C0A1A 100%)',
          color: '#FFFFFF',
          fontWeight: 800,
          fontSize: '1rem',
          padding: '16px 28px',
          borderRadius: '9999px',
          boxShadow: '0 10px 28px rgba(193, 39, 45, 0.45)',
          border: '2px solid rgba(255, 255, 255, 0.4)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          cursor: 'pointer',
          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px) scale(1.04)'
          e.currentTarget.style.boxShadow = '0 14px 34px rgba(193, 39, 45, 0.6)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0) scale(1)'
          e.currentTarget.style.boxShadow = '0 10px 28px rgba(193, 39, 45, 0.45)'
        }}
      >
        {/* Icono de gota con pulso de vida */}
        <span style={{
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          backgroundColor: '#FFFFFF',
          color: '#C1272D',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1rem',
          animation: 'pulseHeart 2s infinite ease-in-out'
        }}>
          🩸
        </span>
        
        <span>Quiero ser donante</span>
      </button>
    </div>
  )
}
