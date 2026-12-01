import React, { useState } from 'react'

export default function LifeCalculator() {
  const [donationsCount, setDonationsCount] = useState(2)

  const livesSaved = donationsCount * 3
  const mlDonated = donationsCount * 450
  const plateletsUnits = donationsCount * 1
  const redBloodCellsGrams = (donationsCount * 450 * 0.45).toFixed(0)

  return (
    <section id="calculadora" className="section-beige">
      <div className="container">
        
        {/* Cabecera de la Calculadora de Vidas */}
        <div className="section-header">
          <div className="section-badge">IMPACTO EN TIEMPO REAL</div>
          <h2 className="section-title">CALCULADORA DE VIDAS SALVADAS</h2>
          <p className="section-subtitle">
            Mueve el selector para descubrir el impacto humano y biológico de tus donaciones voluntarias:
          </p>
        </div>

        <div className="calc-card" style={{
          maxWidth: '850px',
          margin: '0 auto',
          backgroundColor: 'var(--color-white)',
          borderRadius: '28px',
          padding: '40px 36px',
          boxShadow: 'var(--shadow-card)',
          border: '1px solid var(--color-border)'
        }}>
          {/* Slider interactivo */}
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <label style={{
              display: 'block',
              fontSize: '1.25rem',
              fontWeight: 700,
              color: 'var(--color-wine-red)',
              marginBottom: '16px'
            }}>
              ¿Cuántas veces has donado (o planeas donar este año)?
            </label>

            <div className="calc-count-display" style={{
              display: 'inline-block',
              fontSize: '3.2rem',
              fontWeight: 900,
              color: 'var(--color-blood-red)',
              fontFamily: 'var(--font-display)',
              marginBottom: '12px'
            }}>
              {donationsCount} {donationsCount === 1 ? 'donación' : 'donaciones'}
            </div>

            <div className="calc-slider-wrap" style={{ padding: '0 20px' }}>
              <input 
                type="range" 
                min="1" 
                max="12" 
                value={donationsCount}
                onChange={(e) => setDonationsCount(parseInt(e.target.value, 10))}
                style={{
                  width: '100%',
                  height: '10px',
                  borderRadius: '5px',
                  accentColor: 'var(--color-blood-red)',
                  cursor: 'pointer'
                }}
              />
              <div className="calc-slider-labels" style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.85rem',
                color: 'var(--color-text-muted)',
                marginTop: '8px',
                fontWeight: 600
              }}>
                <span>1 donación</span>
                <span>4 al año (máx. varones)</span>
                <span>12 donaciones acumuladas</span>
              </div>
            </div>
          </div>

          {/* Tarjetas de resultados calculados */}
          <div className="responsive-grid-calc" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '20px',
            marginBottom: '32px'
          }}>
            {/* Vidas salvadas */}
            <div className="calc-result-card" style={{
              backgroundColor: '#FFF5F5',
              borderRadius: '20px',
              padding: '24px 18px',
              textAlign: 'center',
              border: '2px solid rgba(193, 39, 45, 0.25)',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)'
            }}>
              <div className="calc-result-value" style={{
                fontSize: '2.8rem',
                fontWeight: 900,
                color: '#C1272D',
                lineHeight: 1,
                marginBottom: '8px'
              }}>
                {livesSaved}
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#111111' }}>
                Vidas Salvadas
              </div>
              <div style={{ fontSize: '0.84rem', color: '#444444', marginTop: '4px', fontWeight: 600 }}>
                Receptores directos
              </div>
            </div>

            {/* Mililitros de vida */}
            <div className="calc-result-card" style={{
              backgroundColor: '#F8FAFC',
              borderRadius: '20px',
              padding: '24px 18px',
              textAlign: 'center',
              border: '1.5px solid rgba(0, 0, 0, 0.08)',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)'
            }}>
              <div className="calc-result-value" style={{
                fontSize: '2.5rem',
                fontWeight: 900,
                color: '#5C0A1A',
                lineHeight: 1,
                marginBottom: '8px'
              }}>
                {mlDonated} <span style={{ fontSize: '1.2rem' }}>ml</span>
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#111111' }}>
                Sangre Donada
              </div>
              <div style={{ fontSize: '0.84rem', color: '#444444', marginTop: '4px', fontWeight: 600 }}>
                Regenerada naturalmente
              </div>
            </div>

            {/* Plaquetas */}
            <div className="calc-result-card" style={{
              backgroundColor: '#F0FDF4',
              borderRadius: '20px',
              padding: '24px 18px',
              textAlign: 'center',
              border: '1.5px solid rgba(34, 197, 94, 0.25)',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)'
            }}>
              <div className="calc-result-value" style={{
                fontSize: '2.5rem',
                fontWeight: 900,
                color: '#15803D',
                lineHeight: 1,
                marginBottom: '8px'
              }}>
                {plateletsUnits}
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#111111' }}>
                Pool de Plaquetas
              </div>
              <div style={{ fontSize: '0.84rem', color: '#444444', marginTop: '4px', fontWeight: 600 }}>
                Para dengue o leucemia
              </div>
            </div>

            {/* Glóbulos rojos */}
            <div className="calc-result-card" style={{
              backgroundColor: '#FDFBF7',
              borderRadius: '20px',
              padding: '24px 18px',
              textAlign: 'center',
              border: '1.5px solid rgba(0, 0, 0, 0.08)',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)'
            }}>
              <div className="calc-result-value" style={{
                fontSize: '2.5rem',
                fontWeight: 900,
                color: '#C1272D',
                lineHeight: 1,
                marginBottom: '8px'
              }}>
                ~{redBloodCellsGrams} <span style={{ fontSize: '1.2rem' }}>ml</span>
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#111111' }}>
                Hematíes Puros
              </div>
              <div style={{ fontSize: '0.84rem', color: '#444444', marginTop: '4px', fontWeight: 600 }}>
                Oxígeno para cirugías
              </div>
            </div>
          </div>

          {/* Mensaje motivador según la cantidad */}
          <div style={{
            backgroundColor: '#F8FAFC',
            borderRadius: '16px',
            padding: '18px 24px',
            textAlign: 'center',
            fontSize: '1.02rem',
            color: '#111111',
            fontWeight: 700,
            borderLeft: '5px solid #C1272D',
            border: '1px solid rgba(0, 0, 0, 0.06)'
          }}>
            🌟 {donationsCount >= 4 
              ? '¡Eres un donante recurrente ejemplar! Tu compromiso mantiene vivo el banco de sangre de Iquitos.' 
              : 'Con tan solo comenzar con 1 donación, le devuelves el aliento a tres familias de Loreto.'}
          </div>
        </div>

      </div>
    </section>
  )
}
