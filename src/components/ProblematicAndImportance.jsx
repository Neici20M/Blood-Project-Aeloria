import React, { useState } from 'react'
import { SCIENTIFIC_STATS, DISEASES_DATA, BLOOD_COMPONENTS } from '../data/bloodData'

export default function ProblematicAndImportance({ onOpenDonorModal }) {
  const [selectedDisease, setSelectedDisease] = useState(0)

  // Paleta en tonos Gris para la sección "Solución y Solidaridad"
  const grisBlanco = '#F9FAFB'      // Gris muy claro / blanco grisáceo para títulos principales
  const grisClaro = '#E5E7EB'       // Gris claro para subtítulos y destacados
  const grisMedio = '#D1D5DB'       // Gris medio suave para párrafos y descripciones legibles
  const grisAcento = '#9CA3AF'      // Gris tenue para badges, notas y metadatos
  const grisBorde = 'rgba(209, 213, 219, 0.25)'

  return (
    <section id="problematica-e-importancia" className="section-beige" style={{ paddingTop: '80px', paddingBottom: '90px' }}>
      <div className="container">
        
        {/* =========================================================================
            PARTE 1: LA PROBLEMÁTICA DE LA SANGRE EN PERÚ Y LORETO
           ========================================================================= */}
        <div className="section-header" style={{ marginBottom: '46px' }}>
          <div className="section-badge">CRISIS Y EVIDENCIA CIENTÍFICA</div>
          <h2 className="section-title">LA PROBLEMÁTICA: LA SANGRE NO SE FABRICA</h2>
          <p className="section-subtitle">
            En el Perú y especialmente en la región Loreto, la falta de donantes voluntarios fidelizados pone en riesgo diario la vida de cientos de personas.
          </p>
        </div>

        {/* Tarjetas de estadísticas científicas */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '20px',
          marginBottom: '48px'
        }}>
          {SCIENTIFIC_STATS.map((stat, idx) => (
            <div 
              key={idx} 
              className="card-white" 
              style={{
                textAlign: 'center',
                padding: '26px 18px',
                borderTop: `4px solid ${idx % 2 === 0 ? 'var(--color-blood-red)' : 'var(--color-wine-red)'}`
              }}
            >
              <div style={{
                fontSize: '2.4rem',
                fontWeight: 900,
                color: idx % 2 === 0 ? 'var(--color-blood-red)' : 'var(--color-wine-red)',
                fontFamily: 'var(--font-display)',
                marginBottom: '6px'
              }}>
                {stat.value}
              </div>
              <h4 style={{
                fontSize: '1rem',
                color: 'var(--color-black)',
                fontWeight: 700,
                marginBottom: '6px'
              }}>
                {stat.label}
              </h4>
              <p style={{
                fontSize: '0.86rem',
                color: 'var(--color-text-muted)',
                lineHeight: 1.45
              }}>
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Enfermedades donde se necesita donación urgente */}
        <div style={{
          backgroundColor: 'var(--color-white)',
          borderRadius: '24px',
          padding: '36px',
          boxShadow: 'var(--shadow-card)',
          border: '1px solid var(--color-border)',
          marginBottom: '70px'
        }}>
          <div style={{ marginBottom: '24px', textAlign: 'center' }}>
            <span style={{
              color: 'var(--color-blood-red)',
              fontWeight: 700,
              fontSize: '0.86rem',
              textTransform: 'uppercase',
              letterSpacing: '0.08em'
            }}>
              Casos Médicos Reales
            </span>
            <h3 style={{ fontSize: '1.75rem', color: 'var(--color-wine-red)', marginTop: '6px' }}>
              ¿En qué enfermedades y emergencias se necesita tu sangre?
            </h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.96rem' }}>
              Explora las condiciones clínicas atendidas día a día en los hospitales de Iquitos:
            </p>
          </div>

          {/* Selector de patologías */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            justifyContent: 'center',
            marginBottom: '28px'
          }}>
            {DISEASES_DATA.map((disease, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedDisease(idx)}
                style={{
                  padding: '9px 18px',
                  borderRadius: '9999px',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  border: selectedDisease === idx ? '2px solid var(--color-blood-red)' : '1px solid var(--color-border)',
                  backgroundColor: selectedDisease === idx ? 'var(--color-blood-red)' : 'var(--color-beige-light)',
                  color: selectedDisease === idx ? 'var(--color-white)' : 'var(--color-black)',
                  boxShadow: selectedDisease === idx ? '0 4px 12px rgba(193, 39, 45, 0.25)' : 'none'
                }}
              >
                {disease.title.split(' ')[0]} {disease.title.split(' ')[1] || ''}
              </button>
            ))}
          </div>

          {/* Ficha de la enfermedad seleccionada */}
          <div style={{
            backgroundColor: 'var(--color-beige-light)',
            borderRadius: '18px',
            padding: '26px',
            border: '1px solid var(--color-border)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
            alignItems: 'center'
          }}>
            <div>
              <div style={{
                display: 'inline-block',
                backgroundColor: 'rgba(92, 10, 26, 0.1)',
                color: 'var(--color-wine-red)',
                fontSize: '0.8rem',
                fontWeight: 700,
                padding: '4px 12px',
                borderRadius: '8px',
                marginBottom: '10px'
              }}>
                {DISEASES_DATA[selectedDisease].tag}
              </div>
              <h4 style={{ fontSize: '1.35rem', color: 'var(--color-wine-red)', marginBottom: '10px' }}>
                {DISEASES_DATA[selectedDisease].title}
              </h4>
              <p style={{ fontSize: '0.98rem', color: 'var(--color-text)', lineHeight: 1.6 }}>
                {DISEASES_DATA[selectedDisease].description}
              </p>
            </div>

            <div style={{
              backgroundColor: 'var(--color-white)',
              padding: '20px 22px',
              borderRadius: '14px',
              borderLeft: '4px solid var(--color-blood-red)',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-blood-red)', textTransform: 'uppercase' }}>
                Requerimiento Transfusional Vital
              </span>
              <p style={{ fontSize: '1.08rem', fontWeight: 700, color: 'var(--color-wine-red)', marginTop: '4px' }}>
                {DISEASES_DATA[selectedDisease].need}
              </p>
              <div style={{ marginTop: '12px', fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>
                🏥 Respaldo continuo en Hospital Regional de Loreto y Hospital Apoyo Iquitos.
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            PARTE 2: SECCIÓN "SOLUCIÓN Y SOLIDARIDAD" (LETRAS EN TONOS GRIS)
           ========================================================================= */}
        <div style={{
          background: 'linear-gradient(160deg, #2D0208 0%, #1E0105 100%)',
          borderRadius: '30px',
          padding: '50px 36px',
          border: `2px solid ${grisBorde}`,
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
          position: 'relative',
          color: grisClaro
        }}>
          
          <div className="section-header" style={{ marginBottom: '40px' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'rgba(209, 213, 219, 0.12)',
              color: grisClaro,
              padding: '6px 18px',
              borderRadius: '9999px',
              fontSize: '0.84rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '14px',
              border: '1px solid rgba(209, 213, 219, 0.35)',
              backdropFilter: 'blur(6px)'
            }}>
              SOLUCIÓN Y SOLIDARIDAD
            </div>

            <h2 style={{
              fontSize: '2.4rem',
              color: grisBlanco,
              fontWeight: 900,
              letterSpacing: '-0.02em',
              marginBottom: '16px',
              textShadow: '0 2px 12px rgba(0, 0, 0, 0.5)'
            }}>
              LA IMPORTANCIA DE DONAR: CÓMO TU SANGRE TRANSFORMA LA REALIDAD
            </h2>

            <p style={{
              fontSize: '1.14rem',
              color: grisMedio,
              lineHeight: 1.7,
              maxWidth: '750px',
              margin: '0 auto'
            }}>
              Frente a la escasez crítica en Iquitos, la donación voluntaria es el único puente hacia la supervivencia. Conoce el valor incalculable de tu generosidad:
            </p>
          </div>

          {/* Las 3 Tarjetas del Wireframe con letras en tono gris */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px',
            marginBottom: '46px'
          }}>
            
            {/* 1. Salva vidas */}
            <div style={{
              backgroundColor: 'rgba(74, 6, 18, 0.65)',
              borderRadius: '20px',
              padding: '28px 24px',
              border: `1.5px solid ${grisBorde}`,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              backdropFilter: 'blur(8px)'
            }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '14px',
                backgroundColor: 'rgba(209, 213, 219, 0.15)',
                color: grisClaro,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px',
                border: '1px solid rgba(209, 213, 219, 0.3)'
              }}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </div>

              <h4 style={{ fontSize: '1.3rem', color: grisBlanco, fontWeight: 800, marginBottom: '8px' }}>
                Salva vidas
              </h4>

              <p style={{ fontSize: '0.94rem', color: grisMedio, lineHeight: 1.6, flexGrow: 1 }}>
                Texto breve sobre pacientes que necesitan sangre cada día: madres con complicaciones de parto, accidentados y niños con leucemia.
              </p>

              <div style={{ marginTop: '14px', fontSize: '0.84rem', color: grisClaro, fontWeight: 800, letterSpacing: '0.02em' }}>
                ⚡ 1 donación = hasta 3 vidas salvadas
              </div>
            </div>

            {/* 2. Beneficios */}
            <div style={{
              backgroundColor: 'rgba(74, 6, 18, 0.65)',
              borderRadius: '20px',
              padding: '28px 24px',
              border: `1.5px solid ${grisBorde}`,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              backdropFilter: 'blur(8px)'
            }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '14px',
                backgroundColor: 'rgba(209, 213, 219, 0.15)',
                color: grisClaro,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px',
                border: '1px solid rgba(209, 213, 219, 0.3)'
              }}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                </svg>
              </div>

              <h4 style={{ fontSize: '1.3rem', color: grisBlanco, fontWeight: 800, marginBottom: '8px' }}>
                Beneficios para el donante
              </h4>

              <p style={{ fontSize: '0.94rem', color: grisMedio, lineHeight: 1.6, flexGrow: 1 }}>
                Texto breve sobre los beneficios para el donante: estimula la regeneración de nuevas células, equilibra los niveles de hierro y recibes un chequeo preventivo gratuito.
              </p>

              <div style={{ marginTop: '14px', fontSize: '0.84rem', color: grisClaro, fontWeight: 800, letterSpacing: '0.02em' }}>
                🩺 Salud cardiovascular y celular
              </div>
            </div>

            {/* 3. Solidaridad */}
            <div style={{
              backgroundColor: 'rgba(74, 6, 18, 0.65)',
              borderRadius: '20px',
              padding: '28px 24px',
              border: `1.5px solid ${grisBorde}`,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              backdropFilter: 'blur(8px)'
            }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '14px',
                backgroundColor: 'rgba(209, 213, 219, 0.15)',
                color: grisClaro,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px',
                border: '1px solid rgba(209, 213, 219, 0.3)'
              }}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                  <line x1="9" y1="9" x2="9.01" y2="9"/>
                  <line x1="15" y1="9" x2="15.01" y2="9"/>
                </svg>
              </div>

              <h4 style={{ fontSize: '1.3rem', color: grisBlanco, fontWeight: 800, marginBottom: '8px' }}>
                Solidaridad comunitaria
              </h4>

              <p style={{ fontSize: '0.94rem', color: grisMedio, lineHeight: 1.6, flexGrow: 1 }}>
                Texto breve sobre el impacto en la comunidad: fortalece la red asistencial en la Amazonía, donde no podemos recibir suministros terrestres de otras regiones.
              </p>

              <div style={{ marginTop: '14px', fontSize: '0.84rem', color: grisClaro, fontWeight: 800, letterSpacing: '0.02em' }}>
                🤝 Unión que sostiene a Iquitos
              </div>
            </div>

          </div>

          {/* =========================================================================
              PARTE 3: LA CIENCIA DEL FRACCIONAMIENTO (450 ML = 3 VIDAS)
             ========================================================================= */}
          <div style={{
            backgroundColor: 'rgba(40, 2, 7, 0.7)',
            borderRadius: '24px',
            padding: '32px 28px',
            border: `1.5px solid ${grisBorde}`
          }}>
            <div style={{ textAlign: 'center', marginBottom: '26px' }}>
              <span style={{ fontSize: '0.86rem', fontWeight: 800, color: grisAcento, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                ¿Qué contiene la sangre y cómo se fraccionan los 450 ml?
              </span>

              <h4 style={{ fontSize: '1.55rem', color: grisBlanco, marginTop: '6px', fontWeight: 800 }}>
                Una sola donación, tres terapias biológicas distintas
              </h4>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '18px'
            }}>
              {BLOOD_COMPONENTS.map((comp, idx) => (
                <div 
                  key={idx}
                  style={{
                    backgroundColor: 'rgba(65, 5, 15, 0.75)',
                    borderRadius: '16px',
                    padding: '20px',
                    border: `1px solid ${grisBorde}`,
                    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.3)',
                    color: grisClaro
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      color: '#FFFFFF',
                      backgroundColor: 'rgba(229, 37, 45, 0.65)',
                      padding: '3px 8px',
                      borderRadius: '6px'
                    }}>
                      {comp.fraction}
                    </span>
                  </div>

                  <h5 style={{ color: grisBlanco, fontSize: '1.1rem', fontWeight: 800, marginBottom: '6px' }}>
                    {comp.name}
                  </h5>

                  <p style={{ fontSize: '0.86rem', color: grisMedio, lineHeight: 1.5, marginBottom: '10px' }}>
                    {comp.role}
                  </p>

                  <div style={{
                    fontSize: '0.78rem',
                    backgroundColor: 'rgba(0, 0, 0, 0.3)',
                    padding: '6px 10px',
                    borderRadius: '8px',
                    color: grisClaro,
                    fontWeight: 700,
                    border: '1px solid rgba(209, 213, 219, 0.2)'
                  }}>
                    🎯 {comp.target}
                  </div>
                </div>
              ))}
            </div>

            {/* Botón de acción para abrir el formulario modal */}
            <div style={{ textAlign: 'center', marginTop: '32px' }}>
              <button 
                type="button"
                onClick={onOpenDonorModal}
                className="btn-primary"
                style={{
                  padding: '15px 38px',
                  fontSize: '1.05rem',
                  borderRadius: '9999px',
                  boxShadow: '0 8px 24px rgba(229, 37, 45, 0.5)'
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
                Quiero ser donante ahora
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
