import React, { useState } from 'react'
import { SCIENTIFIC_STATS, DISEASES_DATA } from '../data/bloodData'

export default function Problematic() {
  const [selectedDisease, setSelectedDisease] = useState(0)

  return (
    <section id="problematica" className="section-beige">
      <div className="container">
        
        {/* Cabecera de sección */}
        <div className="section-header">
          <div className="section-badge">EVIDENCIA CIENTÍFICA</div>
          <h2 className="section-title">LA PROBLEMÁTICA: LA SANGRE NO SE FABRICA</h2>
          <p className="section-subtitle">
            Datos reales sobre la escasez de unidades en el Perú y las enfermedades críticas donde cada gota es la diferencia entre la vida y la muerte.
          </p>
        </div>

        {/* Tarjetas estadísticas de datos científicos */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '24px',
          marginBottom: '56px'
        }}>
          {SCIENTIFIC_STATS.map((stat, idx) => (
            <div 
              key={idx} 
              className="card-white" 
              style={{
                textAlign: 'center',
                padding: '28px 20px',
                borderTop: `4px solid ${idx % 2 === 0 ? 'var(--color-blood-red)' : 'var(--color-wine-red)'}`
              }}
            >
              <div style={{
                fontSize: '2.5rem',
                fontWeight: 900,
                color: idx % 2 === 0 ? 'var(--color-blood-red)' : 'var(--color-wine-red)',
                fontFamily: 'var(--font-display)',
                marginBottom: '8px'
              }}>
                {stat.value}
              </div>
              <h4 style={{
                fontSize: '1.05rem',
                color: 'var(--color-black)',
                fontWeight: 700,
                marginBottom: '8px'
              }}>
                {stat.label}
              </h4>
              <p style={{
                fontSize: '0.88rem',
                color: 'var(--color-text-muted)',
                lineHeight: 1.5
              }}>
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Sección interactiva: Enfermedades que requieren donación */}
        <div style={{
          backgroundColor: 'var(--color-white)',
          borderRadius: '24px',
          padding: '36px',
          boxShadow: 'var(--shadow-card)',
          border: '1px solid var(--color-border)'
        }}>
          <div style={{ marginBottom: '28px', textAlign: 'center' }}>
            <span style={{
              color: 'var(--color-blood-red)',
              fontWeight: 700,
              fontSize: '0.86rem',
              textTransform: 'uppercase',
              letterSpacing: '0.08em'
            }}>
              Impacto Clínico en Hospitales
            </span>
            <h3 style={{ fontSize: '1.8rem', color: 'var(--color-wine-red)', marginTop: '6px' }}>
              ¿En qué enfermedades y emergencias se necesita tu sangre?
            </h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.98rem' }}>
              Selecciona una condición clínica para ver la necesidad médica directa:
            </p>
          </div>

          {/* Selector de enfermedades (Tabs interactivas) */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            justifyContent: 'center',
            marginBottom: '32px'
          }}>
            {DISEASES_DATA.map((disease, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedDisease(idx)}
                style={{
                  padding: '10px 20px',
                  borderRadius: '9999px',
                  fontSize: '0.9rem',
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

          {/* Detalle de la enfermedad seleccionada */}
          <div style={{
            backgroundColor: 'var(--color-beige-light)',
            borderRadius: '18px',
            padding: '28px',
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
              <h4 style={{ fontSize: '1.4rem', color: 'var(--color-wine-red)', marginBottom: '12px' }}>
                {DISEASES_DATA[selectedDisease].title}
              </h4>
              <p style={{ fontSize: '1.02rem', color: 'var(--color-text)', lineHeight: 1.6 }}>
                {DISEASES_DATA[selectedDisease].description}
              </p>
            </div>

            <div style={{
              backgroundColor: 'var(--color-white)',
              padding: '20px 24px',
              borderRadius: '14px',
              borderLeft: '4px solid var(--color-blood-red)',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <span style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-blood-red)', textTransform: 'uppercase' }}>
                Requerimiento Transfusional
              </span>
              <p style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-wine-red)', marginTop: '6px' }}>
                {DISEASES_DATA[selectedDisease].need}
              </p>
              <div style={{ marginTop: '14px', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                🏥 Casos atendidos a diario en el Hospital Regional de Loreto y Hospital Apoyo Iquitos.
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
