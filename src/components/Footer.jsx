import React from 'react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="site-footer" style={{
      backgroundColor: '#1E0105',
      borderTop: '1px solid rgba(255, 255, 255, 0.15)',
      paddingTop: '70px',
      paddingBottom: '40px',
      color: '#FFFFFF'
    }}>
      <div className="container">
        
        {/* Wireframe Sección 8: PIE DE PÁGINA */}
        <div className="responsive-grid-footer" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '40px',
          paddingBottom: '48px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.15)'
        }}>

          {/* Columna 1: Logo Blood Project oficial y Frase del wireframe */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
              <img 
                src="/blood-project-logo.jpg" 
                alt="Blood Project Logo" 
                style={{
                  width: '48px',
                  height: '48px',
                  objectFit: 'contain',
                  borderRadius: '10px',
                  filter: 'drop-shadow(0 4px 8px rgba(229, 37, 45, 0.4))'
                }}
              />
              <span style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '1.25rem',
                color: '#FFFFFF',
                letterSpacing: '0.04em'
              }}>
                BLOOD PROJECT
              </span>
            </div>

            {/* Texto exacto del wireframe */}
            <p style={{
              fontSize: '0.98rem',
              color: 'var(--color-beige)',
              marginBottom: '16px',
              fontWeight: 500
            }}>
              Donar sangre es salvar vidas.
            </p>

            <p style={{
              fontSize: '0.88rem',
              color: 'rgba(245, 238, 221, 0.75)',
              lineHeight: 1.5
            }}>
              Una iniciativa dedicada a sensibilizar e interconectar a la comunidad loretana con los bancos de sangre de Iquitos.
            </p>
          </div>

          {/* Columna 2: Contacto según wireframe */}
          <div>
            <h4 style={{
              fontSize: '1.15rem',
              color: '#FFFFFF',
              fontWeight: 800,
              marginBottom: '16px'
            }}>
              Contacto
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.94rem', color: 'var(--color-beige)' }}>
              <p>
                <strong style={{ color: '#FFFFFF' }}>Correo:</strong> contacto@bloodproject.org
              </p>
              <p>
                <strong style={{ color: '#FFFFFF' }}>Teléfono:</strong> +51 965 123 456
              </p>
              <p>
                <strong style={{ color: '#FFFFFF' }}>TikTok:</strong> @bloodproject.aeloria
              </p>
              <p>
                <strong style={{ color: '#FFFFFF' }}>Dirección:</strong> Iquitos, Loreto, Perú
              </p>
            </div>
          </div>

          {/* Columna 3: Redes sociales según wireframe con TikTok */}
          <div>
            <h4 style={{
              fontSize: '1.15rem',
              color: '#FFFFFF',
              fontWeight: 800,
              marginBottom: '16px'
            }}>
              Redes sociales
            </h4>

            {/* Círculos de redes sociales incluyendo TikTok */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '18px', flexWrap: 'wrap' }}>
              {/* TikTok */}
              <a 
                href="https://www.tiktok.com/@bloodproject.aeloria" 
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.12)',
                  border: '1.5px solid rgba(255, 255, 255, 0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  transition: 'all 0.25s ease'
                }}
                aria-label="TikTok"
                title="Síguenos en TikTok"
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#000000'
                  e.currentTarget.style.borderColor = '#FF0050'
                  e.currentTarget.style.transform = 'translateY(-3px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.12)'
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.45)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3 15.28 6.34 6.34 0 0 0 9.34 21.62a6.34 6.34 0 0 0 6.34-6.34V8.58a8.27 8.27 0 0 0 4.84 1.56v-3.45z"/>
                </svg>
              </a>

              {/* Facebook */}
              <a 
                href="#redes" 
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  border: '1.5px solid rgba(255, 255, 255, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  transition: 'all 0.25s ease'
                }}
                aria-label="Facebook"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>

              {/* Instagram */}
              <a 
                href="#redes" 
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  border: '1.5px solid rgba(255, 255, 255, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  transition: 'all 0.25s ease'
                }}
                aria-label="Instagram"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>

              {/* WhatsApp */}
              <a 
                href="https://wa.me/51965123456" 
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  border: '1.5px solid rgba(255, 255, 255, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  transition: 'all 0.25s ease'
                }}
                aria-label="WhatsApp"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.52 3.48A11.93 11.93 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.23-1.63a11.9 11.9 0 0 0 5.83 1.51h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.21-3.52-8.43z"/>
                </svg>
              </a>
            </div>

            {/* Acceso directo a TikTok */}
            <div style={{ marginBottom: '18px' }}>
              <a 
                href="https://www.tiktok.com/@bloodproject.aeloria"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#FFFFFF',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  padding: '6px 14px',
                  borderRadius: '9999px',
                  fontSize: '0.86rem',
                  fontWeight: 700,
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  transition: 'all 0.25s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'
                  e.currentTarget.style.borderColor = '#FFFFFF'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)'
                }}
              >
                <span style={{ fontSize: '1rem' }}>🎵</span>
                <span>TikTok: @bloodproject.aeloria</span>
              </a>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="btn-outline"
              style={{
                fontSize: '0.86rem',
                padding: '8px 18px',
                borderRadius: '9999px'
              }}
            >
              ↑ Volver arriba
            </button>
          </div>

        </div>

        {/* Sección de créditos oficial */}
        <div style={{
          paddingTop: '32px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px'
        }}>
          <div style={{
            fontSize: '1.1rem',
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '0.02em'
          }}>
            Desarrollado por el grupo AELORIA
          </div>

          <div style={{
            fontSize: '0.98rem',
            color: 'var(--color-beige)',
            fontWeight: 600
          }}>
            Proyecto creado por <span style={{ color: '#FF5C65', fontWeight: 800 }}>Jayla Lozano</span> y <span style={{ color: '#FF5C65', fontWeight: 800 }}>Neici Muñoz</span>
          </div>

          <div style={{
            fontSize: '0.82rem',
            color: 'rgba(245, 238, 221, 0.65)',
            marginTop: '6px'
          }}>
            © {new Date().getFullYear()} Blood Project: Aeloria. Todos los derechos reservados.
          </div>
        </div>

      </div>
    </footer>
  )
}
