import React from 'react'
import { DONATION_STEPS } from '../data/bloodData'

export default function DonationProcess() {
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

        {/* Diagrama de proceso con círculos numerados 1, 2, 3, 4 conectados por línea (como en el wireframe) */}
        <div style={{
          position: 'relative',
          margin: '40px 0 60px 0'
        }}>
          {/* Línea horizontal conectora (en pantallas grandes) */}
          <div style={{
            position: 'absolute',
            top: '40px',
            left: '12%',
            right: '12%',
            height: '4px',
            backgroundColor: 'var(--color-border)',
            zIndex: 1,
            display: 'block'
          }} />

          {/* Grid de los 4 pasos */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px',
            position: 'relative',
            zIndex: 2
          }}>
            {DONATION_STEPS.map((step) => (
              <div 
                key={step.step}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center'
                }}
              >
                {/* Círculo con número 1, 2, 3, 4 (exacto como en el wireframe) */}
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-white)',
                  border: '3px solid var(--color-wine-red)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.8rem',
                  fontWeight: 900,
                  color: 'var(--color-wine-red)',
                  marginBottom: '20px',
                  boxShadow: 'var(--shadow-md)',
                  fontFamily: 'var(--font-display)',
                  transition: 'all 0.3s ease'
                }}>
                  {step.step}
                </div>

                {/* Título del paso según wireframe */}
                <h3 style={{
                  fontSize: '1.35rem',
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
                  color: 'var(--color-text-muted)',
                  lineHeight: 1.5,
                  maxWidth: '240px',
                  marginBottom: '14px'
                }}>
                  {step.fullDesc}
                </p>

                {/* Badge de tiempo */}
                <span style={{
                  fontSize: '0.8rem',
                  backgroundColor: 'var(--color-beige)',
                  color: 'var(--color-wine-red)',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  fontWeight: 600
                }}>
                  ⏱️ {step.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Sección de Llamado a la Acción según Wireframe (Sección 7) */}
        <div style={{
          backgroundColor: 'var(--color-beige)',
          borderRadius: '24px',
          padding: '54px 32px',
          textAlign: 'center',
          border: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-card)'
        }}>
          <h2 style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            color: 'var(--color-wine-red)',
            fontWeight: 900,
            marginBottom: '18px',
            textTransform: 'uppercase'
          }}>
            TU DONACIÓN PUEDE SALVAR VIDAS
          </h2>
          <p style={{
            fontSize: '1.15rem',
            color: 'var(--color-text)',
            maxWidth: '620px',
            margin: '0 auto 32px auto',
            lineHeight: 1.6
          }}>
            No dejes para mañana la vida que puedes salvar hoy en Iquitos. El procedimiento es rápido, seguro y atendido por profesionales.
          </p>
          <a 
            href="#formulario" 
            className="btn-primary" 
            style={{ 
              fontSize: '1.1rem',
              padding: '16px 42px',
              borderRadius: '9999px',
              textDecoration: 'none'
            }}
          >
            PARTICIPA AHORA
          </a>
        </div>

      </div>
    </section>
  )
}
