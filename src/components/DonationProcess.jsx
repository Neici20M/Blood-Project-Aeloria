import React, { useRef } from 'react'
import { DONATION_STEPS } from '../data/bloodData'
import MobileCarouselNav from './MobileCarouselNav'

export default function DonationProcess() {
  const stepsTrackRef = useRef(null)
  return (
    <section id="proceso" className="section-white">
      <div className="container">
        
        {/* Cabecera del wireframe: 6. PROCESO DE DONACIÓN */}
        <div className="section-header">
          <div className="section-badge">PASO A PASO</div>
          <h2 className="section-title">PROCESO DE DONACIÓN</h2>
          <p className="section-subtitle">
            Donar sangre es rápido, indoloro y absolutamente seguro. Conoce el recorrido en 4 pasos sencillos:
          </p>
        </div>

        {/* Diagrama de proceso con círculos numerados 1, 2, 3, 4 conectados por línea */}
        <div style={{
          position: 'relative',
          margin: '40px 0 60px 0'
        }}>
          {/* Línea horizontal conectora en blanco translúcido */}
          <div className="process-connector-line" style={{
            position: 'absolute',
            top: '40px',
            left: '12%',
            right: '12%',
            height: '4px',
            backgroundColor: 'rgba(255, 255, 255, 0.25)',
            zIndex: 1,
            display: 'block'
          }} />

          {/* Grid de los 4 pasos dentro de tarjetas blancas elevadas */}
          <div
            ref={stepsTrackRef}
            className="responsive-grid-steps mobile-carousel-track"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '24px',
              position: 'relative',
              zIndex: 2
            }}
          >
            {DONATION_STEPS.map((step) => (
              <div 
                key={step.step}
                className="card-white"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  padding: '30px 20px',
                  borderRadius: '24px'
                }}
              >
                {/* Círculo con número 1, 2, 3, 4 */}
                <div style={{
                  width: '74px',
                  height: '74px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #C1272D 0%, #5C0A1A 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.7rem',
                  fontWeight: 900,
                  color: '#FFFFFF',
                  marginBottom: '18px',
                  boxShadow: '0 6px 18px rgba(193, 39, 45, 0.35)',
                  fontFamily: 'var(--font-display)',
                  border: '3px solid #FFFFFF'
                }}>
                  {step.step}
                </div>

                {/* Título del paso */}
                <h3 style={{
                  fontSize: '1.3rem',
                  color: 'var(--color-wine-red)',
                  fontWeight: 800,
                  marginBottom: '6px'
                }}>
                  {step.title}
                </h3>

                {/* Frase breve del wireframe */}
                <div style={{
                  fontSize: '0.94rem',
                  fontWeight: 700,
                  color: 'var(--color-blood-red)',
                  marginBottom: '10px'
                }}>
                  {step.shortDesc}
                </div>

                {/* Explicación detallada */}
                <p style={{
                  fontSize: '0.88rem',
                  color: '#333333',
                  lineHeight: 1.5,
                  maxWidth: '240px',
                  marginBottom: '14px',
                  flexGrow: 1
                }}>
                  {step.fullDesc}
                </p>

                {/* Badge de tiempo */}
                <span style={{
                  fontSize: '0.8rem',
                  backgroundColor: 'var(--color-beige-light)',
                  color: 'var(--color-wine-red)',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  fontWeight: 700,
                  border: '1px solid var(--color-border)'
                }}>
                  ⏱️ {step.time}
                </span>
              </div>
            ))}
          </div>
          <MobileCarouselNav trackRef={stepsTrackRef} itemCount={DONATION_STEPS.length} darkBg={true} />
        </div>

        {/* =========================================================================
            SECCIÓN CTA: TU DONACIÓN PUEDE SALVAR VIDAS (FORMA Y FONDO DEL CORAZÓN)
           ========================================================================= */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginTop: '60px'
        }}>
          <div className="heart-cta-card" style={{
            position: 'relative',
            width: '100%',
            maxWidth: '520px',
            aspectRatio: '576 / 1024',
            backgroundImage: "url('/corazon-aeloria.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            borderRadius: '32px',
            overflow: 'hidden',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
            border: '3px solid rgba(255, 255, 255, 0.7)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '38px 26px',
            boxSizing: 'border-box'
          }}>
            {/* Capa de iluminación y degradado artístico para resaltar el corazón al centro con texto legible */}
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.94) 0%, rgba(255, 255, 255, 0.35) 42%, rgba(255, 255, 255, 0.92) 85%, rgba(255, 255, 255, 0.98) 100%)',
              backdropFilter: 'blur(1.5px)',
              zIndex: 1
            }} />

            {/* Contenido Superior */}
            <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: 'rgba(193, 39, 45, 0.12)',
                color: '#C1272D',
                padding: '6px 16px',
                borderRadius: '9999px',
                fontSize: '0.84rem',
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                border: '1px solid rgba(193, 39, 45, 0.25)',
                marginBottom: '14px'
              }}>
                ❤️ Latido de Vida • Aeloria
              </span>

              <h2 style={{
                fontSize: 'clamp(1.7rem, 4vw, 2.3rem)',
                color: '#111111',
                fontWeight: 900,
                lineHeight: 1.15,
                textTransform: 'uppercase',
                letterSpacing: '-0.02em',
                textShadow: '0 2px 8px rgba(255, 255, 255, 0.9)'
              }}>
                TU DONACIÓN PUEDE SALVAR VIDAS
              </h2>
            </div>

            {/* Espacio central transparente que deja lucir la pintura del corazón */}
            <div className="heart-cta-spacer" style={{ flexGrow: 1, minHeight: '130px' }} />

            {/* Contenido Inferior con fondo claro para lectura perfecta */}
            <div className="heart-cta-bottom" style={{
              position: 'relative',
              zIndex: 2,
              textAlign: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.92)',
              borderRadius: '22px',
              padding: '24px 20px',
              border: '1.5px solid rgba(255, 255, 255, 0.9)',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
              backdropFilter: 'blur(8px)'
            }}>
              <p style={{
                fontSize: '1.02rem',
                color: '#111111',
                lineHeight: 1.6,
                fontWeight: 600,
                marginBottom: '20px'
              }}>
                No dejes para mañana la vida que puedes salvar hoy en Iquitos. El procedimiento es rápido, seguro y atendido por profesionales de la salud.
              </p>

              <a 
                href="#formulario" 
                className="btn-primary" 
                style={{ 
                  fontSize: '1.05rem',
                  padding: '15px 36px',
                  borderRadius: '9999px',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 8px 24px rgba(193, 39, 45, 0.45)'
                }}
              >
                <span>❤️</span> PARTICIPA AHORA
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
