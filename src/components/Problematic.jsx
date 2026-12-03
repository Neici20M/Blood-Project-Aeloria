import React, { useState, useRef } from 'react'
import { SCIENTIFIC_STATS, DISEASES_DATA } from '../data/bloodData'
import MobileCarouselNav from './MobileCarouselNav'

export default function Problematic() {
  const [selectedDisease, setSelectedDisease] = useState(0)
  const statsTrackRef = useRef(null)

  return (
    <section id="problematica" className="problematic-section" style={{ paddingTop: '85px', paddingBottom: '90px' }}>
      <div className="container">
        
        {/* Cabecera de la sección */}
        <div className="section-header" style={{ marginBottom: '46px' }}>
          <div className="section-badge">CRISIS Y EVIDENCIA CIENTÍFICA</div>
          <h2 className="section-title">LA PROBLEMÁTICA: LA SANGRE NO SE FABRICA</h2>
          <p className="section-subtitle">
            En el Perú y especialmente en la región Loreto, la falta de donantes voluntarios fidelizados pone en riesgo diario la vida de cientos de personas.
          </p>
        </div>

        {/* =========================================================================
            PARTE 1: TARJETAS DE ESTADÍSTICAS CIENTÍFICAS (FONDO BLANCO, LETRAS NEGRAS)
           ========================================================================= */}
        <div
          ref={statsTrackRef}
          className="responsive-grid-cards mobile-carousel-track"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '22px',
            marginBottom: '48px'
          }}
        >
          {SCIENTIFIC_STATS.map((stat, idx) => (
            <div 
              key={idx} 
              className="card-white" 
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '20px',
                textAlign: 'center',
                padding: '28px 20px',
                borderTop: `4px solid ${idx % 2 === 0 ? '#C1272D' : '#5C0A1A'}`,
                border: '1.5px solid rgba(0, 0, 0, 0.08)',
                boxShadow: '0 10px 26px rgba(0, 0, 0, 0.25)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{
                  fontSize: '2.4rem',
                  fontWeight: 900,
                  color: idx % 2 === 0 ? '#C1272D' : '#5C0A1A',
                  fontFamily: 'var(--font-display)',
                  marginBottom: '8px',
                  letterSpacing: '-0.02em'
                }}>
                  {stat.value}
                </div>

                <div style={{
                  fontSize: '1.08rem',
                  fontWeight: 800,
                  color: '#111111',
                  marginBottom: '10px'
                }}>
                  {stat.label}
                </div>

                <p style={{
                  fontSize: '0.94rem',
                  color: '#222222',
                  lineHeight: 1.6
                }}>
                  {stat.description}
                </p>
              </div>

              <div style={{
                marginTop: '16px',
                fontSize: '0.8rem',
                color: '#555555',
                borderTop: '1px solid #EEEEEE',
                paddingTop: '10px',
                fontWeight: 600
              }}>
                🏥 Requerimiento asistencial en Loreto
              </div>
            </div>
          ))}
        </div>
        <MobileCarouselNav trackRef={statsTrackRef} itemCount={SCIENTIFIC_STATS.length} darkBg={true} />

        {/* =========================================================================
            PARTE 2: ENFERMEDADES FRECUENTES EN LORETO (FONDO BLANCO, LETRAS NEGRAS)
           ========================================================================= */}
        <div className="problematic-epi-box" style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '26px',
          padding: '38px 30px',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.35)',
          border: '2px solid rgba(193, 39, 45, 0.2)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <span style={{
              fontSize: '0.86rem',
              fontWeight: 800,
              color: '#C1272D',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              display: 'inline-block',
              backgroundColor: 'rgba(193, 39, 45, 0.08)',
              padding: '4px 14px',
              borderRadius: '9999px',
              marginBottom: '10px'
            }}>
              Epidemiología Amazónica
            </span>

            <h3 style={{ fontSize: '1.85rem', color: '#111111', fontWeight: 900 }}>
              ¿En qué enfermedades y emergencias se necesita tu sangre?
            </h3>
            <p style={{ fontSize: '1.02rem', color: '#333333', maxWidth: '700px', margin: '8px auto 0 auto' }}>
              Selecciona una patología para conocer su gravedad clínica y por qué la disponibilidad inmediata de hemocomponentes define la supervivencia:
            </p>
          </div>

          {/* Botones de selección de enfermedad */}
          <div className="disease-tabs-row" style={{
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
                className="disease-tab-btn"
                onClick={() => setSelectedDisease(idx)}
                style={{
                  padding: '10px 18px',
                  borderRadius: '9999px',
                  fontSize: '0.92rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  border: selectedDisease === idx ? '2px solid #C1272D' : '1px solid #D1D5DB',
                  backgroundColor: selectedDisease === idx ? '#C1272D' : '#F9FAFB',
                  color: selectedDisease === idx ? '#FFFFFF' : '#111111',
                  boxShadow: selectedDisease === idx ? '0 4px 12px rgba(193, 39, 45, 0.3)' : 'none'
                }}
              >
                {disease.title}
              </button>
            ))}
          </div>

          {/* Tarjeta de detalle de la enfermedad seleccionada con texto negro super legible */}
          <div className="responsive-grid-2 problematic-detail-card" style={{
            backgroundColor: '#FDFBF7',
            borderRadius: '20px',
            padding: '30px',
            border: '1.5px solid rgba(0, 0, 0, 0.08)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
            alignItems: 'center'
          }}>
            <div>
              <div style={{
                display: 'inline-block',
                fontSize: '0.8rem',
                fontWeight: 800,
                color: '#C1272D',
                backgroundColor: 'rgba(193, 39, 45, 0.1)',
                padding: '4px 12px',
                borderRadius: '6px',
                marginBottom: '10px'
              }}>
                {DISEASES_DATA[selectedDisease].tag}
              </div>

              <h4 style={{ fontSize: '1.65rem', color: '#111111', fontWeight: 800, marginBottom: '12px' }}>
                {DISEASES_DATA[selectedDisease].title}
              </h4>

              <p style={{ fontSize: '1.02rem', color: '#222222', lineHeight: 1.65, marginBottom: '14px' }}>
                {DISEASES_DATA[selectedDisease].description}
              </p>
            </div>

            <div style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              padding: '24px',
              border: '2px solid rgba(193, 39, 45, 0.18)',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)'
            }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#5C0A1A', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Requerimiento transfusional indispensable
              </span>
              <p style={{ fontSize: '1.18rem', fontWeight: 800, color: '#C1272D', marginTop: '6px' }}>
                {DISEASES_DATA[selectedDisease].need}
              </p>
              <div style={{ marginTop: '14px', fontSize: '0.88rem', color: '#333333' }}>
                🏥 Respaldo continuo en el <strong>Hospital Regional de Loreto "Felipe Arriola Iglesias"</strong> y el <strong>Hospital Apoyo Iquitos "César Garayar García"</strong>.
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
