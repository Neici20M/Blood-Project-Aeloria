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

        <div style={{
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

            <div style={{
              display: 'inline-block',
              fontSize: '3.2rem',
              fontWeight: 900,
              color: 'var(--color-blood-red)',
              fontFamily: 'var(--font-display)',
              marginBottom: '12px'
            }}>
              {donationsCount} {donationsCount === 1 ? 'donación' : 'donaciones'}
            </div>

            <div style={{ padding: '0 20px' }}>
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
              <div style={{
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
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '20px',
            marginBottom: '32px'
          }}>
            {/* Vidas salvadas */}
            <div style={{
              backgroundColor: 'var(--color-beige-light)',
              borderRadius: '20px',
              padding: '24px 18px',
              textAlign: 'center',
              border: '2px solid rgba(193, 39, 45, 0.2)'
            }}>
              <div style={{
                fontSize: '2.8rem',
                fontWeight: 900,
                color: 'var(--color-blood-red)',
                lineHeight: 1,
                marginBottom: '8px'
              }}>
                {livesSaved}
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-wine-red)' }}>
                Vidas Salvadas
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                Receptores directos
              </div>
            </div>

            {/* Mililitros de vida */}
            <div style={{
              backgroundColor: 'var(--color-beige-light)',
              borderRadius: '20px',
              padding: '24px 18px',
              textAlign: 'center',
              border: '1px solid var(--color-border)'
            }}>
              <div style={{
                fontSize: '2.5rem',
                fontWeight: 900,
                color: 'var(--color-wine-red)',
                lineHeight: 1,
                marginBottom: '8px'
              }}>
                {mlDonated} <span style={{ fontSize: '1.2rem' }}>ml</span>
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-wine-red)' }}>
                Sangre Donada
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                Regenerada por tu cuerpo
              </div>
            </div>

            {/* Plaquetas */}
            <div style={{
              backgroundColor: 'var(--color-beige-light)',
              borderRadius: '20px',
              padding: '24px 18px',
              textAlign: 'center',
              border: '1px solid var(--color-border)'
            }}>
              <div style={{
                fontSize: '2.5rem',
                fontWeight: 900,
                color: 'var(--color-blood-red)',
                lineHeight: 1,
                marginBottom: '8px'
              }}>
                {plateletsUnits}
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-wine-red)' }}>
                Pool de Plaquetas
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                Para dengue o leucemia
              </div>
            </div>

            {/* Glóbulos rojos */}
            <div style={{
              backgroundColor: 'var(--color-beige-light)',
              borderRadius: '20px',
              padding: '24px 18px',
              textAlign: 'center',
              border: '1px solid var(--color-border)'
            }}>
              <div style={{
                fontSize: '2.5rem',
                fontWeight: 900,
                color: 'var(--color-wine-red)',
                lineHeight: 1,
                marginBottom: '8px'
              }}>
                ~{redBloodCellsGrams} <span style={{ fontSize: '1.2rem' }}>ml</span>
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-wine-red)' }}>
                Hematíes Puros
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                Oxígeno para cirugías
              </div>
            </div>
          </div>

          {/* Mensaje motivador según la cantidad */}
          <div style={{
            backgroundColor: 'var(--color-beige)',
            borderRadius: '16px',
            padding: '18px 24px',
            textAlign: 'center',
            fontSize: '1rem',
            color: 'var(--color-wine-red)',
            fontWeight: 600,
            borderLeft: '4px solid var(--color-blood-red)'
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
