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

        {/* Diagrama de proceso con círculos numerados 1, 2, 3, 4 conectados por línea */}
        <div style={{
          position: 'relative',
          margin: '40px 0 60px 0'
        }}>
          {/* Línea horizontal conectora en blanco translúcido */}
          <div style={{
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
        </div>

        {/* Sección de Llamado a la Acción según Wireframe (Sección 7) */}
        <div className="card-white" style={{
          borderRadius: '28px',
          padding: '54px 32px',
          textAlign: 'center',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)'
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
            color: '#333333',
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
