import React, { useState, useEffect } from 'react'

export default function Navbar({ onOpenDonorModal }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lista completa de secciones para el menú móvil
  const SECTIONS = [
    { id: 'inicio', title: 'Inicio', icon: '🏠' },
    { id: 'sobre-nosotros', title: 'Sobre nosotros', icon: '👥' },
    { id: 'problematica', title: 'Problemática', icon: '📊' },
    { id: 'solucion-y-solidaridad', title: 'Solución y Solidaridad', icon: '🤝' },
    { id: 'calculadora', title: 'Calculadora de vidas', icon: '🧮' },
    { id: 'motivacion', title: 'Motivación para donar', icon: '💡' },
    { id: 'requisitos', title: 'Requisitos para donar', icon: '📋' },
    { id: 'proceso', title: 'Proceso de donación', icon: '🔄' },
    { id: 'mitos', title: 'Mitos vs Realidad', icon: '⚖️' },
    { id: 'simulador', title: 'Simulador Clínico', icon: '🧪' },
    { id: 'formulario', title: 'Registro de Donante', icon: '✍️' },
  ]

  return (
    <header className="navbar-fixed" style={{
      boxShadow: scrolled ? '0 6px 24px rgba(0, 0, 0, 0.45)' : 'none',
      borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
      transition: 'all 0.3s ease',
      backgroundColor: scrolled ? 'rgba(38, 2, 7, 0.96)' : 'rgba(50, 4, 10, 0.92)',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000
    }}>
      <div className="container nav-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '80px' }}>
        
        {/* LOGO OFICIAL BLOOD PROJECT */}
        <a href="#inicio" className="nav-logo" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <img 
            src="/blood-project-logo.jpg" 
            alt="Blood Project Logo" 
            style={{
              width: '50px',
              height: '50px',
              objectFit: 'contain',
              borderRadius: '10px',
              filter: 'drop-shadow(0 4px 8px rgba(229, 37, 45, 0.4))'
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span className="nav-brand-title" style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '1.2rem',
              letterSpacing: '0.04em',
              color: '#FFFFFF',
              lineHeight: 1
            }}>
              BLOOD PROJECT
            </span>
            <span className="nav-brand-sub" style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              color: 'var(--color-beige)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase'
            }}>
              Aeloria • Iquitos
            </span>
          </div>
        </a>

        {/* CONTENEDOR DERECHO: ENLACES DE NAVEGACIÓN Y MENÚ MÓVIL */}
        <div className="nav-actions-right" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          
          {/* Enlaces principales rápidos en desktop */}
          <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center' }}>
            <ul className="nav-links" style={{ display: 'flex', listStyle: 'none', gap: '20px', margin: 0, padding: 0 }}>
              <li><a href="#inicio" className="nav-link">Inicio</a></li>
              <li><a href="#sobre-nosotros" className="nav-link">Nosotros</a></li>
              <li><a href="#problematica" className="nav-link">Problemática</a></li>
              <li><a href="#solucion-y-solidaridad" className="nav-link">Solución</a></li>
              <li><a href="#calculadora" className="nav-link">Calculadora</a></li>
              <li><a href="#requisitos" className="nav-link">Requisitos</a></li>
              <li><a href="#proceso" className="nav-link">Proceso</a></li>
              <li><a href="#mitos" className="nav-link">Mitos</a></li>
              <li><a href="#simulador" className="nav-link">Simulador</a></li>
            </ul>
          </nav>

          {/* Toggle móvil para pantallas pequeñas */}
          <button 
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              background: 'transparent',
              border: 'none',
              padding: '8px',
              color: '#FFFFFF',
              cursor: 'pointer'
            }}
            className="mobile-toggle-btn"
            aria-label="Abrir menú móvil"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              {mobileMenuOpen ? (
                <path d="M18 6L6 18M6 6l12 12"/>
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16"/>
              )}
            </svg>
          </button>
        </div>

      </div>

      {/* Menú desplegable móvil */}
      {mobileMenuOpen && (
        <div className="mobile-drawer" style={{
          backgroundColor: '#260207',
          borderBottom: '2px solid var(--color-blood-red)',
          padding: '20px 24px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.5)'
        }}>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px', margin: 0, padding: 0 }}>
            {SECTIONS.map((sec) => (
              <li key={sec.id}>
                <a 
                  href={`#${sec.id}`} 
                  onClick={() => setMobileMenuOpen(false)} 
                  style={{ color: '#FFFFFF', fontWeight: 700, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <span>{sec.icon}</span> {sec.title}
                </a>
              </li>
            ))}
          </ul>
          {onOpenDonorModal && (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false)
                onOpenDonorModal()
              }}
              className="btn-primary"
              style={{ marginTop: '16px', width: '100%' }}
            >
              🩸 Quiero ser donante
            </button>
          )}
        </div>
      )}
    </header>
  )
}
