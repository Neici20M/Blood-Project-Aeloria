import React from 'react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer style={{
      backgroundColor: 'var(--color-white)',
      borderTop: '2px solid var(--color-border)',
      paddingTop: '70px',
      paddingBottom: '40px'
    }}>
      <div className="container">
        
        {/* Wireframe Sección 8: PIE DE PÁGINA */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '40px',
          paddingBottom: '48px',
          borderBottom: '1px solid var(--color-border)'
        }}>

          {/* Columna 1: Logo Blood Project y Frase del wireframe */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #C1272D 0%, #5C0A1A 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF'
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </div>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '1.25rem',
                color: 'var(--color-wine-red)',
                letterSpacing: '0.04em'
              }}>
                BLOOD PROJECT
              </span>
            </div>

            {/* Texto exacto del wireframe */}
            <p style={{
              fontSize: '0.98rem',
              color: 'var(--color-text)',
              marginBottom: '16px',
              fontWeight: 500
            }}>
              Donar sangre es salvar vidas.
            </p>

            <p style={{
              fontSize: '0.88rem',
              color: 'var(--color-text-muted)',
              lineHeight: 1.5
            }}>
              Una iniciativa dedicada a sensibilizar e interconectar a la comunidad loretana con los bancos de sangre de Iquitos.
            </p>
          </div>

          {/* Columna 2: Contacto según wireframe */}
          <div>
            <h4 style={{
              fontSize: '1.15rem',
              color: 'var(--color-wine-red)',
              fontWeight: 800,
              marginBottom: '16px'
            }}>
              Contacto
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.94rem', color: 'var(--color-text)' }}>
              <p>
                <strong>Correo:</strong> contacto@bloodproject.org
              </p>
              <p>
                <strong>Teléfono:</strong> +51 965 123 456
              </p>
              <p>
                <strong>Dirección:</strong> Iquitos, Loreto, Perú
              </p>
            </div>
          </div>

          {/* Columna 3: Redes sociales según wireframe */}
          <div>
            <h4 style={{
              fontSize: '1.15rem',
              color: 'var(--color-wine-red)',
              fontWeight: 800,
              marginBottom: '16px'
            }}>
              Redes sociales
            </h4>

            {/* 3 círculos según wireframe */}
            <div style={{ display: 'flex', gap: '14px', marginBottom: '20px' }}>
              {/* Facebook */}
              <a 
                href="#redes" 
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-beige-light)',
                  border: '1.5px solid var(--color-wine-red)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-wine-red)',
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
                  backgroundColor: 'var(--color-beige-light)',
                  border: '1.5px solid var(--color-wine-red)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-wine-red)',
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
                href="#redes" 
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-beige-light)',
                  border: '1.5px solid var(--color-wine-red)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-wine-red)',
                  transition: 'all 0.25s ease'
                }}
                aria-label="WhatsApp"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.52 3.48A11.93 11.93 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.23-1.63a11.9 11.9 0 0 0 5.83 1.51h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.21-3.52-8.43z"/>
                </svg>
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

        {/* Sección de créditos exigida por el usuario:
            "prouecto creado por Jayla lozano y Neici muñoz"
            "Desarrollado por el grupo AELORIA" */}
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
            color: 'var(--color-wine-red)',
            letterSpacing: '0.02em'
          }}>
            Desarrollado por el grupo AELORIA
          </div>

          <div style={{
            fontSize: '0.98rem',
            color: 'var(--color-black)',
            fontWeight: 600
          }}>
            Proyecto creado por <span style={{ color: 'var(--color-blood-red)', fontWeight: 800 }}>Jayla Lozano</span> y <span style={{ color: 'var(--color-blood-red)', fontWeight: 800 }}>Neici Muñoz</span>
          </div>

          <div style={{
            fontSize: '0.82rem',
            color: 'var(--color-text-muted)',
            marginTop: '6px'
          }}>
            © {new Date().getFullYear()} Blood Project: Aeloria. Todos los derechos reservados.
          </div>
        </div>

      </div>
    </footer>
  )
}
