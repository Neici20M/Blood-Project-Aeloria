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

  return (
    <header className="navbar-fixed" style={{
      boxShadow: scrolled ? '0 4px 20px rgba(92, 10, 26, 0.08)' : 'none',
      borderBottom: '1px solid var(--color-border)',
      transition: 'all 0.3s ease',
      backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.98)' : 'rgba(250, 246, 238, 0.94)'
    }}>
      <div className="container nav-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '80px' }}>
        
        {/* LOGO OFICIAL BLOOD PROJECT CON LA IMAGEN SUBIDA */}
        <a href="#inicio" className="nav-logo" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <img 
            src="/blood-project-logo.jpg" 
            alt="Blood Project Logo" 
            style={{
              width: '52px',
              height: '52px',
              objectFit: 'contain',
              borderRadius: '10px',
              filter: 'drop-shadow(0 4px 8px rgba(193, 39, 45, 0.25))'
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '1.25rem',
              letterSpacing: '0.04em',
              color: 'var(--color-wine-red)',
              lineHeight: 1
            }}>
              BLOOD PROJECT
            </span>
            <span style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              color: 'var(--color-blood-red)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase'
            }}>
              Aeloria • Iquitos
            </span>
          </div>
        </a>

        {/* Enlaces de navegación limpios */}
        <nav style={{ display: 'flex', alignItems: 'center' }}>
          <ul className="nav-links" style={{ display: 'flex', listStyle: 'none', gap: '26px', margin: 0, padding: 0 }}>
            <li><a href="#inicio" className="nav-link">Inicio</a></li>
            <li><a href="#sobre-nosotros" className="nav-link">Sobre nosotros</a></li>
            <li><a href="#problematica-e-importancia" className="nav-link">Problemática e Importancia</a></li>
            <li><a href="#mitos" className="nav-link">Mitos vs Verdad</a></li>
            <li><a href="#requisitos" className="nav-link">Requisitos</a></li>
            <li><a href="#proceso" className="nav-link">Proceso</a></li>
            <li><a href="#calculadora" className="nav-link">Calculadora</a></li>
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
            color: 'var(--color-wine-red)',
            cursor: 'pointer'
          }}
          className="mobile-toggle-btn"
          aria-label="Abrir menú"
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

      {/* Menú desplegable móvil */}
      {mobileMenuOpen && (
        <div style={{
          backgroundColor: '#FFFFFF',
          borderBottom: '2px solid var(--color-wine-red)',
          padding: '20px 24px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
        }}>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px', margin: 0, padding: 0 }}>
            <li><a href="#inicio" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--color-wine-red)', fontWeight: 700 }}>Inicio</a></li>
            <li><a href="#sobre-nosotros" onClick={() => setMobileMenuOpen(false)}>Sobre nosotros</a></li>
            <li><a href="#problematica-e-importancia" onClick={() => setMobileMenuOpen(false)}>Problemática e Importancia</a></li>
            <li><a href="#mitos" onClick={() => setMobileMenuOpen(false)}>Mitos vs Verdad</a></li>
            <li><a href="#requisitos" onClick={() => setMobileMenuOpen(false)}>Requisitos</a></li>
            <li><a href="#proceso" onClick={() => setMobileMenuOpen(false)}>Proceso</a></li>
            <li><a href="#calculadora" onClick={() => setMobileMenuOpen(false)}>Calculadora</a></li>
            <li>
              <button 
                type="button" 
                onClick={() => { setMobileMenuOpen(false); onOpenDonorModal(); }}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: 'var(--color-blood-red)',
                  fontWeight: 700,
                  fontSize: '1rem',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                Abrir Registro de Donante
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
