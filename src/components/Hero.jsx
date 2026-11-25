import React from 'react'

export default function Hero({ onOpenDonorModal }) {
  return (
    <section id="inicio" style={{
      paddingTop: '140px',
      paddingBottom: '90px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Fondo decorativo con ondas biológicas y halos de luz */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        right: '-5%',
        width: '550px',
        height: '550px',
        background: 'radial-gradient(circle, rgba(229, 37, 45, 0.22) 0%, rgba(92, 10, 26, 0) 70%)',
        borderRadius: '50%',
        pointerEvents: 'none'
      }} />

      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '48px',
        alignItems: 'center',
        position: 'relative',
        zIndex: 2
      }}>
        
        {/* Columna Izquierda: Textos y Acciones */}
        <div>
          {/* Badge de iniciativa */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: 'rgba(255, 255, 255, 0.14)',
            color: 'var(--color-beige)',
            padding: '6px 18px',
            borderRadius: '9999px',
            fontWeight: 800,
            fontSize: '0.86rem',
            marginBottom: '20px',
            letterSpacing: '0.04em',
            border: '1px solid rgba(255, 255, 255, 0.25)',
            backdropFilter: 'blur(6px)'
          }}>
            <span style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#FF3841',
              display: 'inline-block',
              boxShadow: '0 0 8px #FF3841'
            }} />
            INICIATIVA HUMANITARIA Y CIENTÍFICA
          </div>

          {/* TÍTULO: Blood project: Aeloria */}
          <h2 style={{
            fontSize: '1.25rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: 'var(--color-beige)',
            marginBottom: '10px'
          }}>
            Blood Project: Aeloria
          </h2>

          {/* TITULAR DEL WIREFRAME: DONAR SANGRE ES SALVAR VIDAS */}
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            marginBottom: '22px',
            textShadow: '0 4px 16px rgba(0, 0, 0, 0.4)'
          }}>
            DONAR SANGRE ES SALVAR VIDAS
          </h1>

          {/* FRASE MOTIVADORA BREVE DEL WIREFRAME */}
          <p style={{
            fontSize: '1.2rem',
            color: 'var(--color-beige)',
            lineHeight: 1.6,
            maxWidth: '540px',
            marginBottom: '36px'
          }}>
            Una frase motivadora breve: <strong style={{ color: '#FFFFFF' }}>tu gesto solidario</strong> le da una nueva oportunidad a quien más lo necesita en los hospitales de nuestra región.
          </p>

          {/* BOTONES PRINCIPALES: "Quiero ser donante" y "Desmentir mitos" */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '16px',
            alignItems: 'center'
          }}>
            <button 
              type="button"
              onClick={onOpenDonorModal}
              className="btn-primary" 
              style={{
                fontSize: '1.05rem',
                padding: '16px 36px',
                borderRadius: '9999px',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              Quiero ser donante
            </button>

            <a 
              href="#mitos" 
              className="btn-secondary"
              style={{
                fontSize: '1.05rem',
                padding: '15px 32px',
                borderRadius: '9999px'
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="16" x2="12" y2="12"/>
                <line x1="12" y1="8" x2="12.01" y2="8"/>
              </svg>
              Desmentir mitos
            </a>
          </div>

          {/* Indicador de impacto rápido */}
          <div style={{
            marginTop: '36px',
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
            paddingTop: '24px',
            borderTop: '1px solid rgba(255, 255, 255, 0.15)'
          }}>
            <div>
              <span style={{ display: 'block', fontSize: '1.6rem', fontWeight: 900, color: '#FFFFFF' }}>450 ml</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-beige)', fontWeight: 600 }}>Solo 10 minutos</span>
            </div>
            <div style={{ width: '1px', height: '36px', backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />
            <div>
              <span style={{ display: 'block', fontSize: '1.6rem', fontWeight: 900, color: 'var(--color-beige)' }}>3 Vidas</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-beige)', fontWeight: 600 }}>Salvas por donación</span>
            </div>
            <div style={{ width: '1px', height: '36px', backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />
            <div>
              <span style={{ display: 'block', fontSize: '1.6rem', fontWeight: 900, color: '#FFFFFF' }}>100%</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-beige)', fontWeight: 600 }}>Seguro y estéril</span>
            </div>
          </div>
        </div>

        {/* Columna Derecha: IMAGEN PRINCIPAL OFICIAL DE BLOOD PROJECT */}
        <div style={{
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          {/* Tarjeta contenedora de la imagen principal */}
          <div className="card-white" style={{
            width: '100%',
            maxWidth: '480px',
            padding: '36px 28px',
            borderRadius: '32px',
            border: '2px solid rgba(255, 255, 255, 0.7)',
            boxShadow: '0 24px 50px rgba(0, 0, 0, 0.5)',
            background: 'linear-gradient(180deg, #FFFFFF 0%, #FAF6EE 100%)',
            textAlign: 'center',
            position: 'relative'
          }}>
            
            {/* Halo pulsante de vida detrás de la bolsa de sangre */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '280px',
              height: '280px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(193, 39, 45, 0.22) 0%, rgba(255, 255, 255, 0) 70%)',
              animation: 'pulseHeart 2.5s infinite ease-in-out',
              pointerEvents: 'none'
            }} />

            {/* IMAGEN PRINCIPAL: Bolsa de sangre oficial de Blood Project */}
            <div style={{ position: 'relative', zIndex: 2, padding: '10px 0' }}>
              <img 
                src="/blood-project-logo.jpg" 
                alt="Blood Project: Aeloria" 
                style={{
                  width: '100%',
                  maxWidth: '360px',
                  height: 'auto',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 16px 28px rgba(92, 10, 26, 0.28))',
                  animation: 'floatGentle 4.5s ease-in-out infinite'
                }}
              />
            </div>

            {/* Texto de la tarjeta */}
            <div style={{ position: 'relative', zIndex: 2, marginTop: '16px' }}>
              <h3 style={{
                fontSize: '1.45rem',
                color: 'var(--color-wine-red)',
                fontWeight: 800,
                marginBottom: '6px'
              }}>
                Cada Gota Cuenta en Iquitos
              </h3>
              
              <p style={{
                fontSize: '0.94rem',
                color: 'var(--color-text-muted)',
                marginBottom: '16px',
                lineHeight: 1.5
              }}>
                Un recurso biológico irremplazable. Tu donación voluntaria es el latido de esperanza que salva vidas.
              </p>

              {/* Botón rápido en la tarjeta */}
              <button
                type="button"
                onClick={onOpenDonorModal}
                className="btn-primary"
                style={{
                  width: '100%',
                  padding: '12px 24px',
                  fontSize: '0.96rem',
                  borderRadius: '9999px'
                }}
              >
                Ser Donante Voluntario
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
