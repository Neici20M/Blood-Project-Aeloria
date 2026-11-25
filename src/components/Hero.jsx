import React from 'react'

export default function Hero({ onOpenDonorModal }) {
  return (
    <section id="inicio" style={{
      paddingTop: '130px',
      paddingBottom: '90px',
      backgroundColor: 'var(--color-beige-light)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Fondo decorativo con ondas biológicas suaves */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        right: '-5%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(193, 39, 45, 0.08) 0%, rgba(245, 238, 221, 0) 70%)',
        borderRadius: '50%',
        pointerEvents: 'none'
      }} />

      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '48px',
        alignItems: 'center'
      }}>
        
        {/* Columna Izquierda: Textos y Acciones */}
        <div>
          {/* Badge de iniciativa */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: 'rgba(193, 39, 45, 0.12)',
            color: 'var(--color-blood-red)',
            padding: '6px 16px',
            borderRadius: '9999px',
            fontWeight: 700,
            fontSize: '0.86rem',
            marginBottom: '20px',
            letterSpacing: '0.04em'
          }}>
            <span style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-blood-red)',
              display: 'inline-block'
            }} />
            INICIATIVA HUMANITARIA Y CIENTÍFICA
          </div>

          {/* TÍTULO GRANDE: Blood project: Aeloria */}
          <h2 style={{
            fontSize: '1.25rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: 'var(--color-wine-red)',
            marginBottom: '10px'
          }}>
            Blood Project: Aeloria
          </h2>

          {/* TITULAR DEL WIREFRAME: DONAR SANGRE ES SALVAR VIDAS */}
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
            fontWeight: 900,
            color: 'var(--color-blood-red)',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            marginBottom: '22px'
          }}>
            DONAR SANGRE ES SALVAR VIDAS
          </h1>

          {/* FRASE MOTIVADORA BREVE DEL WIREFRAME */}
          <p style={{
            fontSize: '1.2rem',
            color: 'var(--color-text)',
            lineHeight: 1.6,
            maxWidth: '540px',
            marginBottom: '36px'
          }}>
            Una frase motivadora breve: <strong style={{ color: 'var(--color-wine-red)' }}>tu gesto solidario</strong> le da una nueva oportunidad a quien más lo necesita en los hospitales de nuestra región.
          </p>

          {/* BOTONES PRINCIPALES: "Quiero ser donante" (abre el globo de registro) y "Desmentir mitos" */}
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
            borderTop: '1px solid var(--color-border)'
          }}>
            <div>
              <span style={{ display: 'block', fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-blood-red)' }}>450 ml</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>Solo 10 minutos</span>
            </div>
            <div style={{ width: '1px', height: '36px', backgroundColor: 'var(--color-border)' }} />
            <div>
              <span style={{ display: 'block', fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-wine-red)' }}>3 Vidas</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>Salvas por donación</span>
            </div>
            <div style={{ width: '1px', height: '36px', backgroundColor: 'var(--color-border)' }} />
            <div>
              <span style={{ display: 'block', fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-blood-red)' }}>100%</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>Seguro y estéril</span>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Ilustración Principal Científica y Emotiva */}
        <div style={{
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          {/* Tarjeta contenedora de la ilustración */}
          <div className="card-white" style={{
            width: '100%',
            maxWidth: '480px',
            padding: '36px',
            borderRadius: '28px',
            border: '2px solid rgba(193, 39, 45, 0.15)',
            boxShadow: '0 20px 45px rgba(92, 10, 26, 0.1)',
            background: 'linear-gradient(180deg, #FFFFFF 0%, #FAF6EE 100%)',
            textAlign: 'center'
          }}>
            
            {/* Animación central de gota de sangre y corazón */}
            <div style={{ position: 'relative', width: '220px', height: '220px', margin: '0 auto 24px auto' }}>
              
              {/* Círculo pulsante de vida */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(193, 39, 45, 0.2) 0%, rgba(255,255,255,0) 70%)',
                animation: 'pulseHeart 2.5s infinite ease-in-out'
              }} />

              {/* SVG estilizado de Gota de Sangre y Células */}
              <svg viewBox="0 0 200 200" width="220" height="220" style={{ filter: 'drop-shadow(0 12px 24px rgba(193, 39, 45, 0.35))' }}>
                <defs>
                  <linearGradient id="bloodGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C1272D" />
                    <stop offset="100%" stopColor="#5C0A1A" />
                  </linearGradient>
                  <linearGradient id="glossGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Gota de Sangre Orgánica */}
                <path 
                  d="M100 25 C100 25, 45 95, 45 135 C45 168, 69 190, 100 190 C131 190, 155 168, 155 135 C155 95, 100 25, 100 25 Z" 
                  fill="url(#bloodGrad)" 
                />

                {/* Brillo especular */}
                <path 
                  d="M100 40 C100 40, 60 98, 60 130 C60 145, 70 160, 85 168 C75 155, 75 130, 85 105 C92 88, 100 40, 100 40 Z" 
                  fill="url(#glossGrad)" 
                />

                {/* Símbolo de Corazón / Vida interior */}
                <path 
                  d="M100 148 L93.5 142 C70 120.7 55 107 55 90 C55 76 66 65 80 65 C88 65 95.5 68.7 100 74.5 C104.5 68.7 112 65 120 65 C134 65 145 76 145 90 C145 107 130 120.7 106.5 142 L100 148 Z" 
                  fill="#FFFFFF" 
                  transform="scale(0.38) translate(162, 175)"
                />

                {/* Pulso electrocardiograma */}
                <path 
                  d="M68 135 L84 135 L90 122 L97 148 L104 116 L111 142 L116 135 L132 135" 
                  fill="none" 
                  stroke="#FFFFFF" 
                  strokeWidth="3.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
              </svg>
            </div>

            {/* Texto de la tarjeta */}
            <h3 style={{
              fontSize: '1.45rem',
              color: 'var(--color-wine-red)',
              fontWeight: 800,
              marginBottom: '8px'
            }}>
              Tu Sangre Conecta Vidas
            </h3>
            
            <p style={{
              fontSize: '0.98rem',
              color: 'var(--color-text-muted)',
              marginBottom: '18px',
              lineHeight: 1.5
            }}>
              Un recurso biológico irremplazable. La ciencia aún no puede fabricar sangre en laboratorio; solo la solidaridad humana puede dar vida.
            </p>

            {/* Pill informativa */}
            <div style={{
              backgroundColor: 'var(--color-beige)',
              border: '1px solid var(--color-border)',
              borderRadius: '16px',
              padding: '12px 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.88rem'
            }}>
              <span style={{ fontWeight: 700, color: 'var(--color-wine-red)' }}>📍 Banco de Sangre Iquitos</span>
              <span style={{ color: 'var(--color-blood-red)', fontWeight: 700 }}>Abierto hoy</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
