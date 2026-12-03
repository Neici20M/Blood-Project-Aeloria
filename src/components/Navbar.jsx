import React, { useState, useEffect, useRef } from 'react'

export default function Navbar({ onOpenDonorModal }) {
  const [scrolled, setScrolled] = useState(false)
  const [isSectionsOpen, setIsSectionsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Cerrar al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsSectionsOpen(false)
      }
    }
    if (isSectionsOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isSectionsOpen])

  // Lista completa de secciones para el buscador de 3 puntos (con Calculadora debajo de Solución y Solidaridad)
  const SECTIONS = [
    { id: 'inicio', title: 'Inicio', icon: '🏠', desc: 'Portada principal y logotipo oficial' },
    { id: 'sobre-nosotros', title: 'Sobre nosotros', icon: '👥', desc: 'Equipo AELORIA (Jayla Lozano y Neici Muñoz)' },
    { id: 'problematica', title: 'Problemática', icon: '📊', desc: '9,600 - 10,000 unidades al año en Iquitos y epidemiología' },
    { id: 'solucion-y-solidaridad', title: 'Solución y Solidaridad', icon: '🤝', desc: 'Importancia de donar, vidas salvadas y fraccionamiento' },
    { id: 'calculadora', title: 'Calculadora de vidas', icon: '🧮', desc: 'Calcula en tiempo real el impacto de tus donaciones' },
    { id: 'motivacion', title: 'Motivación para donar', icon: '💡', desc: '4 razones biológicas y humanas para donar hoy' },
    { id: 'requisitos', title: 'Requisitos para donar', icon: '📋', desc: 'Autotest y checklist de aptitud física' },
    { id: 'proceso', title: 'Proceso de donación', icon: '🔄', desc: 'Los 4 pasos clínicos seguros y sin dolor' },
    { id: 'mitos', title: 'Mitos vs Realidad', icon: '⚖️', desc: 'Tarjetas 3D interactivas con evidencia médica' },
    { id: 'simulador', title: 'Simulador Clínico', icon: '🧪', desc: 'Retos de tipificación y transfusión en urgencias' },
    { id: 'formulario', title: 'Registro de Donante', icon: '✍️', desc: 'Globo de registro voluntario y carnet digital' },
  ]

  const filteredSections = SECTIONS.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.desc.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleNavigate = (sectionId) => {
    setIsSectionsOpen(false)
    setMobileMenuOpen(false)
    setSearchQuery('')
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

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

        {/* CONTENEDOR DERECHO: BUSCADOR DE 3 PUNTOS (SECCIONES) Y ENLACES */}
        <div className="nav-actions-right" style={{ display: 'flex', alignItems: 'center', gap: '20px' }} ref={menuRef}>
          
          {/* Enlaces principales rápidos en desktop */}
          <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center' }}>
            <ul className="nav-links" style={{ display: 'flex', listStyle: 'none', gap: '18px', margin: 0, padding: 0 }}>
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

          {/* =========================================================================
              BOTÓN DE 3 PUNTOS: BUSCADOR Y SELECTOR DE SECCIONES
             ========================================================================= */}
          <div className="sections-dropdown-wrapper" style={{ position: 'relative' }}>
            <button
              type="button"
              className="sections-trigger-btn"
              onClick={() => setIsSectionsOpen(!isSectionsOpen)}
              onMouseEnter={() => {
                if (window.matchMedia('(hover: hover)').matches) {
                  setIsSectionsOpen(true)
                }
              }}
              aria-label="Abrir buscador de secciones de 3 puntos"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: isSectionsOpen ? '#C1272D' : 'rgba(255, 255, 255, 0.14)',
                color: '#FFFFFF',
                border: '1.5px solid rgba(255, 255, 255, 0.3)',
                padding: '9px 18px',
                borderRadius: '9999px',
                fontSize: '0.92rem',
                fontWeight: 800,
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                boxShadow: isSectionsOpen ? '0 4px 16px rgba(193, 39, 45, 0.4)' : 'none'
              }}
            >
              {/* Icono de 3 puntos (tres puntos horizontales / verticales) */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: '#FFFFFF', display: 'inline-block' }}></span>
                <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: '#FFFFFF', display: 'inline-block' }}></span>
                <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: '#FFFFFF', display: 'inline-block' }}></span>
              </div>
              <span>Secciones</span>
            </button>

            {/* PANEL DESPLEGABLE CON BUSCADOR DE SECCIONES (FONDO BLANCO, LETRAS NEGRAS) */}
            {isSectionsOpen && (
              <div 
                className="sections-dropdown-panel"
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 12px)',
                  right: 0,
                  width: '380px',
                  maxHeight: '480px',
                  backgroundColor: '#FFFFFF',
                  borderRadius: '20px',
                  padding: '20px',
                  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
                  border: '2px solid rgba(193, 39, 45, 0.3)',
                  display: 'flex',
                  flexDirection: 'column',
                  zIndex: 2000,
                  animation: 'fadeInMenu 0.25s ease-out'
                }}
              >
                {/* Cabecera del buscador */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '1.1rem' }}>🔍</span>
                    <strong style={{ fontSize: '1rem', color: '#111111' }}>Explorar Secciones</strong>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => setIsSectionsOpen(false)}
                    style={{
                      background: 'none',
                      border: 'none',
                      fontSize: '1.2rem',
                      cursor: 'pointer',
                      color: '#666666',
                      padding: '2px 6px'
                    }}
                  >
                    ✕
                  </button>
                </div>

                {/* Input del buscador rápido */}
                <div style={{ position: 'relative', marginBottom: '14px' }}>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar sección o tema..."
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '12px',
                      border: '1.5px solid #D1D5DB',
                      fontSize: '0.9rem',
                      color: '#111111',
                      backgroundColor: '#F9FAFB',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                    autoFocus
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      style={{
                        position: 'absolute',
                        right: '10px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        color: '#888888',
                        cursor: 'pointer',
                        fontSize: '0.9rem'
                      }}
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Lista interactiva de secciones filtradas */}
                <div style={{
                  overflowY: 'auto',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  paddingRight: '4px'
                }}>
                  {filteredSections.length > 0 ? (
                    filteredSections.map((sec) => (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => handleNavigate(sec.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '12px',
                          padding: '10px 12px',
                          borderRadius: '12px',
                          border: 'none',
                          backgroundColor: 'transparent',
                          textAlign: 'left',
                          cursor: 'pointer',
                          transition: 'background 0.2s ease',
                          color: '#111111'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#FFF5F5'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent'
                        }}
                      >
                        <span style={{ fontSize: '1.25rem', marginTop: '2px' }}>{sec.icon}</span>
                        <div style={{ flexGrow: 1 }}>
                          <div style={{ fontSize: '0.96rem', fontWeight: 800, color: '#C1272D' }}>
                            {sec.title}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: '#444444', lineHeight: 1.35 }}>
                            {sec.desc}
                          </div>
                        </div>
                        <span style={{ color: '#9CA3AF', fontSize: '0.9rem', marginTop: '4px' }}>➔</span>
                      </button>
                    ))
                  ) : (
                    <div style={{ textAlign: 'center', padding: '20px', color: '#666666', fontSize: '0.88rem' }}>
                      No se encontraron secciones para "{searchQuery}"
                    </div>
                  )}
                </div>

              </div>
            )}
          </div>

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
