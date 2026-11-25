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
      boxShadow: scrolled ? '0 6px 24px rgba(0, 0, 0, 0.45)' : 'none',
      borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
      transition: 'all 0.3s ease',
      backgroundColor: scrolled ? 'rgba(38, 2, 7, 0.96)' : 'rgba(50, 4, 10, 0.92)'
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
              filter: 'drop-shadow(0 4px 8px rgba(229, 37, 45, 0.4))'
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '1.25rem',
              letterSpacing: '0.04em',
              color: '#FFFFFF',
              lineHeight: 1
            }}>
              BLOOD PROJECT
            </span>
            <span style={{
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

        {/* Enlaces de navegación limpios con texto blanco */}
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
            color: '#FFFFFF',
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

      {/* Menú desplegable móvil en tema rojo oscuro */}
      {mobileMenuOpen && (
        <div style={{
          backgroundColor: '#260207',
          borderBottom: '2px solid var(--color-blood-red)',
          padding: '20px 24px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.5)'
        }}>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px', margin: 0, padding: 0 }}>
            <li><a href="#inicio" onClick={() => setMobileMenuOpen(false)} style={{ color: '#FFFFFF', fontWeight: 700 }}>Inicio</a></li>
            <li><a href="#sobre-nosotros" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--color-beige)' }}>Sobre nosotros</a></li>
            <li><a href="#problematica-e-importancia" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--color-beige)' }}>Problemática e Importancia</a></li>
            <li><a href="#mitos" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--color-beige)' }}>Mitos vs Verdad</a></li>
            <li><a href="#requisitos" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--color-beige)' }}>Requisitos</a></li>
            <li><a href="#proceso" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--color-beige)' }}>Proceso</a></li>
            <li><a href="#calculadora" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--color-beige)' }}>Calculadora</a></li>
            <li>
              <button 
                type="button" 
                onClick={() => { setMobileMenuOpen(false); onOpenDonorModal(); }}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: '#FF6B72',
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
