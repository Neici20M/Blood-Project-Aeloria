import React, { useState } from 'react'
import { MYTHS_AND_FACTS } from '../data/bloodData'

export default function MythsVsFacts() {
  const [revealed, setRevealed] = useState({})

  const toggleReveal = (id) => {
    setRevealed(prev => ({
      ...prev,
      [id]: !prev[id]
    }))
  }

  return (
    <section id="mitos" className="section-white">
      <div className="container">
        
        {/* Cabecera de sección: Mitos y Verdad interactivo */}
        <div className="section-header">
          <div className="section-badge">INTERACTIVO Y EDUCATIVO</div>
          <h2 className="section-title">MITOS Y VERDADES SOBRE DONAR SANGRE</h2>
          <p className="section-subtitle">
            Haz clic en cada tarjeta para desmentir los temores más comunes con evidencia médica comprobada.
          </p>
        </div>

        {/* Tarjetas interactivas de Mitos vs Verdades */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px'
        }}>
          {MYTHS_AND_FACTS.map((item) => {
            const isRevealed = revealed[item.id]

            return (
              <div 
                key={item.id}
                onClick={() => toggleReveal(item.id)}
                className="card-white"
                style={{
                  padding: '28px',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  border: isRevealed ? '2px solid var(--color-wine-red)' : '1px solid var(--color-border)',
                  backgroundColor: isRevealed ? 'var(--color-beige-light)' : 'var(--color-white)',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  position: 'relative'
                }}
              >
                {/* Header de la tarjeta */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '16px'
                }}>
                  <span style={{
                    backgroundColor: isRevealed ? 'var(--color-wine-red)' : 'rgba(193, 39, 45, 0.1)',
                    color: isRevealed ? 'var(--color-white)' : 'var(--color-blood-red)',
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    padding: '4px 12px',
                    borderRadius: '9999px',
                    letterSpacing: '0.04em'
                  }}>
                    {isRevealed ? '✅ VERDAD CIENTÍFICA' : '❓ MITO COMÚN'}
                  </span>

                  <span style={{
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: 'var(--color-wine-red)'
                  }}>
                    {isRevealed ? 'Clic para ocultar' : 'Clic para revelar'}
                  </span>
                </div>

                {/* El Mito */}
                <h4 style={{
                  fontSize: '1.18rem',
                  color: 'var(--color-black)',
                  marginBottom: '14px',
                  lineHeight: 1.4,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px'
                }}>
                  <span style={{ color: 'var(--color-blood-red)', fontSize: '1.3rem' }}>“</span>
                  <span>{item.myth}</span>
                  <span style={{ color: 'var(--color-blood-red)', fontSize: '1.3rem' }}>”</span>
                </h4>

                {/* La Verdad revelada */}
                {isRevealed ? (
                  <div style={{
                    marginTop: '16px',
                    paddingTop: '16px',
                    borderTop: '2px dashed var(--color-border)',
                    animation: 'floatGentle 0.3s ease'
                  }}>
                    <p style={{
                      fontSize: '0.98rem',
                      color: 'var(--color-text)',
                      lineHeight: 1.6,
                      marginBottom: '12px',
                      fontWeight: 500
                    }}>
                      {item.fact}
                    </p>
                    <div style={{
                      backgroundColor: 'rgba(92, 10, 26, 0.08)',
                      padding: '8px 14px',
                      borderRadius: '10px',
                      fontSize: '0.85rem',
                      color: 'var(--color-wine-red)',
                      fontWeight: 600
                    }}>
                      🔬 Evidencia: {item.scientificReason}
                    </div>
                  </div>
                ) : (
                  <div style={{
                    marginTop: '16px',
                    fontSize: '0.88rem',
                    color: 'var(--color-blood-red)',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <span>Descubre la realidad médica aquí</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="9 18 15 12 9 6"/>
                    </svg>
                  </div>
                )}
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
