import React, { useRef } from 'react'
import { BLOOD_COMPONENTS } from '../data/bloodData'
import MobileCarouselNav from './MobileCarouselNav'

export default function SolucionYSolidaridad() {
  const impactTrackRef = useRef(null)
  const fraccTrackRef = useRef(null)
  return (
    <section 
      id="solucion-y-solidaridad" 
      className="solucion-section"
      style={{ 
        paddingTop: '85px', 
        paddingBottom: '95px',
        position: 'relative'
      }}
    >
      <div className="container">
        
        {/* Cabecera de la sección */}
        <div className="section-header" style={{ marginBottom: '46px' }}>
          <div className="section-badge">RESPUESTA Y COMPROMISO</div>
          <h2 className="section-title">SOLUCIÓN Y SOLIDARIDAD</h2>
          <p className="section-subtitle">
            Frente al déficit crítico en Loreto, la donación voluntaria y fidelizada es la única respuesta médica que asegura la vida. Conoce su impacto directo:
          </p>
        </div>

        {/* =========================================================================
            PARTE 1: LAS 3 TARJETAS PRINCIPALES DE IMPACTO (FONDO CLARO, LETRAS NEGRAS)
           ========================================================================= */}
        <div
          ref={impactTrackRef}
          className="responsive-grid-cards mobile-carousel-track"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '26px',
            marginBottom: '50px'
          }}
        >
          
          {/* 1. Salva vidas */}
          <div 
            className="card-white"
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              padding: '36px 28px',
              border: '2px solid rgba(193, 39, 45, 0.15)',
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              transition: 'all 0.3s ease'
            }}
          >
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '16px',
              backgroundColor: 'rgba(193, 39, 45, 0.1)',
              color: '#C1272D',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px'
            }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </div>

            <h3 style={{ fontSize: '1.45rem', color: '#111111', fontWeight: 800, marginBottom: '12px' }}>
              Salva vidas
            </h3>

            <p style={{ fontSize: '1.02rem', color: '#222222', lineHeight: 1.65, flexGrow: 1 }}>
              Cada día en Iquitos, madres con complicaciones de parto, accidentados de tránsito en carreteras fluviales y niños con leucemia dependen de una transfusión oportuna para sobrevivir.
            </p>

            <div style={{
              marginTop: '20px',
              padding: '10px 14px',
              backgroundColor: '#FFF5F5',
              borderRadius: '12px',
              border: '1px solid rgba(193, 39, 45, 0.2)',
              fontSize: '0.92rem',
              color: '#111111',
              fontWeight: 700
            }}>
              ⚡ <strong style={{ color: '#C1272D' }}>1 donación</strong> = hasta 3 vidas salvadas
            </div>
          </div>

          {/* 2. Beneficios para el donante */}
          <div 
            className="card-white"
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              padding: '36px 28px',
              border: '2px solid rgba(193, 39, 45, 0.15)',
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              transition: 'all 0.3s ease'
            }}
          >
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '16px',
              backgroundColor: 'rgba(193, 39, 45, 0.1)',
              color: '#C1272D',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px'
            }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
              </svg>
            </div>

            <h3 style={{ fontSize: '1.45rem', color: '#111111', fontWeight: 800, marginBottom: '12px' }}>
              Beneficios para el donante
            </h3>

            <p style={{ fontSize: '1.02rem', color: '#222222', lineHeight: 1.65, flexGrow: 1 }}>
              Donar estimula la médula ósea a producir células sanguíneas nuevas y oxigenadas, ayuda a regular los depósitos de hierro en sangre y recibes un chequeo serológico preventivo confidencial.
            </p>

            <div style={{
              marginTop: '20px',
              padding: '10px 14px',
              backgroundColor: '#F0FDF4',
              borderRadius: '12px',
              border: '1px solid rgba(34, 197, 94, 0.25)',
              fontSize: '0.92rem',
              color: '#111111',
              fontWeight: 700
            }}>
              🩺 <strong style={{ color: '#15803D' }}>Salud celular:</strong> regeneración y control preventivo
            </div>
          </div>

          {/* 3. Solidaridad comunitaria */}
          <div 
            className="card-white"
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              padding: '36px 28px',
              border: '2px solid rgba(193, 39, 45, 0.15)',
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              transition: 'all 0.3s ease'
            }}
          >
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '16px',
              backgroundColor: 'rgba(193, 39, 45, 0.1)',
              color: '#C1272D',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px'
            }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                <line x1="9" y1="9" x2="9.01" y2="9"/>
                <line x1="15" y1="9" x2="15.01" y2="9"/>
              </svg>
            </div>

            <h3 style={{ fontSize: '1.45rem', color: '#111111', fontWeight: 800, marginBottom: '12px' }}>
              Solidaridad comunitaria
            </h3>

            <p style={{ fontSize: '1.02rem', color: '#222222', lineHeight: 1.65, flexGrow: 1 }}>
              Al estar en una ciudad amazónica sin acceso terrestre, no podemos recibir sangre por carretera desde Lima. La red de salud de Iquitos depende exclusivamente de la unión y compromiso de nuestra propia gente.
            </p>

            <div style={{
              marginTop: '20px',
              padding: '10px 14px',
              backgroundColor: '#F8FAFC',
              borderRadius: '12px',
              border: '1px solid rgba(15, 23, 42, 0.15)',
              fontSize: '0.92rem',
              color: '#111111',
              fontWeight: 700
            }}>
              🤝 <strong style={{ color: '#0F172A' }}>Autonomía regional:</strong> fuerza que sostiene a Loreto
            </div>
          </div>

        </div>
        <MobileCarouselNav trackRef={impactTrackRef} itemCount={3} darkBg={true} />

        {/* =========================================================================
            PARTE 2: LA CIENCIA DEL FRACCIONAMIENTO (FONDO CLARO, LETRAS NEGRAS)
           ========================================================================= */}
        <div className="solucion-fracc-box" style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '26px',
          padding: '40px 34px',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.35)',
          border: '2px solid rgba(193, 39, 45, 0.2)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <span style={{
              fontSize: '0.88rem',
              fontWeight: 800,
              color: '#C1272D',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              display: 'inline-block',
              backgroundColor: 'rgba(193, 39, 45, 0.08)',
              padding: '5px 16px',
              borderRadius: '9999px',
              marginBottom: '10px'
            }}>
              ¿Qué contiene tu sangre y cómo se aprovechan los 450 ml?
            </span>

            <h3 style={{ fontSize: '1.85rem', color: '#111111', fontWeight: 900, letterSpacing: '-0.02em' }}>
              Una sola donación genera tres terapias biológicas distintas
            </h3>
            <p style={{ fontSize: '1.05rem', color: '#333333', maxWidth: '720px', margin: '8px auto 0 auto' }}>
              En el banco de sangre, cada unidad donada pasa por un proceso de centrifugación que separa sus componentes esenciales para ayudar a tres pacientes específicos:
            </p>
          </div>

          <div
            ref={fraccTrackRef}
            className="responsive-grid-cards mobile-carousel-track"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '22px'
            }}
          >
            {BLOOD_COMPONENTS.map((comp, idx) => (
              <div 
                key={idx}
                style={{
                  backgroundColor: '#FDFBF7',
                  borderRadius: '18px',
                  padding: '24px',
                  border: '1.5px solid rgba(0, 0, 0, 0.08)',
                  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span style={{
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      color: '#FFFFFF',
                      backgroundColor: '#C1272D',
                      padding: '4px 10px',
                      borderRadius: '8px',
                      letterSpacing: '0.04em'
                    }}>
                      {comp.fraction}
                    </span>
                    <span style={{ fontSize: '1.1rem' }}>🩸</span>
                  </div>

                  <h4 style={{ color: '#111111', fontSize: '1.25rem', fontWeight: 800, marginBottom: '8px' }}>
                    {comp.name}
                  </h4>

                  <p style={{ fontSize: '0.94rem', color: '#222222', lineHeight: 1.55, marginBottom: '16px' }}>
                    {comp.role}
                  </p>
                </div>

                <div style={{
                  fontSize: '0.86rem',
                  backgroundColor: '#FFFFFF',
                  padding: '8px 12px',
                  borderRadius: '10px',
                  color: '#111111',
                  fontWeight: 700,
                  border: '1px solid rgba(0, 0, 0, 0.1)'
                }}>
                  🎯 <strong>Indicación:</strong> {comp.target}
                </div>
              </div>
            ))}
          </div>
          <MobileCarouselNav trackRef={fraccTrackRef} itemCount={BLOOD_COMPONENTS.length} darkBg={false} />

          <div style={{
            marginTop: '30px',
            textAlign: 'center',
            fontSize: '0.92rem',
            color: '#444444',
            backgroundColor: '#F8FAFC',
            padding: '14px 20px',
            borderRadius: '14px',
            border: '1px solid rgba(0, 0, 0, 0.06)'
          }}>
            💡 <strong>Dato de los hospitales de Iquitos:</strong> Las plaquetas tienen una vida útil de solo 5 a 7 días, por eso la necesidad de donantes voluntarios fidelizados es constante cada semana.
          </div>
        </div>

      </div>
    </section>
  )
}
