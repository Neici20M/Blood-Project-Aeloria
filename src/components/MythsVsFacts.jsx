import React, { useState } from 'react'
import { MYTHS_AND_FACTS } from '../data/bloodData'

export default function MythsVsFacts() {
  const [flippedCards, setFlippedCards] = useState({})

  const toggleFlip = (id) => {
    setFlippedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }))
  }

  const flipAll = () => {
    const allFlipped = Object.keys(flippedCards).length === MYTHS_AND_FACTS.length && 
                       Object.values(flippedCards).every(Boolean)
    
    if (allFlipped) {
      setFlippedCards({})
    } else {
      const newFlipped = {}
      MYTHS_AND_FACTS.forEach(item => {
        newFlipped[item.id] = true
      })
      setFlippedCards(newFlipped)
    }
  }

  return (
    <section id="mitos" className="section-white" style={{ paddingTop: '85px', paddingBottom: '95px' }}>
      <div className="container">
        
        {/* Cabecera de sección */}
        <div className="section-header">
          <div className="section-badge">INTERACTIVO EN 3D</div>
          <h2 className="section-title">MITOS Y VERDADES SOBRE DONAR SANGRE</h2>
          <p className="section-subtitle">
            Haz clic en cada tarjeta para <strong>girarla en 3D</strong> y descubrir la realidad médica detrás de cada creencia popular.
          </p>

          <div style={{ marginTop: '18px' }}>
            <button
              type="button"
              onClick={flipAll}
              className="btn-outline"
              style={{
                borderRadius: '9999px',
                padding: '8px 22px',
                fontSize: '0.88rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span>🔄</span> Girar todas las tarjetas a la vez
            </button>
          </div>
        </div>

        {/* Grid de Tarjetas 3D Giratorias (Flip Cards) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: '28px'
        }}>
          {MYTHS_AND_FACTS.map((item) => {
            const isFlipped = !!flippedCards[item.id]

            return (
              <div 
                key={item.id}
                onClick={() => toggleFlip(item.id)}
                style={{
                  perspective: '1200px',
                  minHeight: '290px',
                  cursor: 'pointer'
                }}
                role="button"
                tabIndex={0}
                aria-label={`Tarjeta ${item.id}: ${item.myth}. Haz clic para girar.`}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') toggleFlip(item.id) }}
              >
                {/* Contenedor Interior 3D */}
                <div style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  transformStyle: 'preserve-3d',
                  transition: 'transform 0.65s cubic-bezier(0.34, 1.3, 0.64, 1)',
                  transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                }}>
                  
                  {/* ========================================================
                      CARA FRONTAL: EL MITO
                     ======================================================== */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    backgroundColor: 'var(--color-white)',
                    borderRadius: '24px',
                    padding: '30px 26px',
                    border: '2px solid var(--color-border)',
                    boxShadow: '0 8px 24px rgba(17, 17, 17, 0.07)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxSizing: 'border-box'
                  }}>
                    <div>
                      {/* Badge superior */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '16px'
                      }}>
                        <span style={{
                          backgroundColor: 'rgba(193, 39, 45, 0.1)',
                          color: 'var(--color-blood-red)',
                          fontSize: '0.8rem',
                          fontWeight: 800,
                          padding: '4px 12px',
                          borderRadius: '9999px',
                          letterSpacing: '0.04em'
                        }}>
                          ❓ MITO #{item.id}
                        </span>

                        <span style={{
                          fontSize: '0.78rem',
                          color: 'var(--color-wine-red)',
                          fontWeight: 700,
                          backgroundColor: 'var(--color-beige-light)',
                          padding: '4px 10px',
                          borderRadius: '8px',
                          border: '1px solid var(--color-border)'
                        }}>
                          Girar ↻
                        </span>
                      </div>

                      {/* Texto del Mito con comillas grandes */}
                      <h4 style={{
                        fontSize: '1.2rem',
                        color: 'var(--color-black)',
                        lineHeight: 1.45,
                        fontWeight: 700,
                        marginTop: '8px'
                      }}>
                        <span style={{ color: 'var(--color-blood-red)', fontSize: '1.5rem', marginRight: '4px' }}>“</span>
                        {item.myth}
                        <span style={{ color: 'var(--color-blood-red)', fontSize: '1.5rem', marginLeft: '4px' }}>”</span>
                      </h4>
                    </div>

                    {/* Botón visual de instrucción al pie de la cara frontal */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingTop: '16px',
                      borderTop: '1px solid var(--color-border)',
                      marginTop: '16px'
                    }}>
                      <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--color-blood-red)' }}>
                        ¿Será verdad o mentira?
                      </span>
                      <span style={{
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        color: 'var(--color-wine-red)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}>
                        Ver realidad ➔
                      </span>
                    </div>
                  </div>

                  {/* ========================================================
                      CARA TRASERA: LA REALIDAD / VERDAD CIENTÍFICA
                     ======================================================== */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    background: 'linear-gradient(145deg, #FFFFFF 0%, #F5EEDD 100%)',
                    borderRadius: '24px',
                    padding: '30px 26px',
                    border: '2.5px solid var(--color-wine-red)',
                    boxShadow: '0 16px 36px rgba(92, 10, 26, 0.22)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxSizing: 'border-box'
                  }}>
                    <div>
                      {/* Badge superior de verdad */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '14px'
                      }}>
                        <span style={{
                          backgroundColor: '#2E7D32',
                          color: '#FFFFFF',
                          fontSize: '0.8rem',
                          fontWeight: 800,
                          padding: '4px 12px',
                          borderRadius: '9999px',
                          letterSpacing: '0.04em',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}>
                          <span>✓</span> LA VERDAD CIENTÍFICA
                        </span>

                        <span style={{
                          fontSize: '0.78rem',
                          color: 'var(--color-wine-red)',
                          fontWeight: 700,
                          backgroundColor: '#FFFFFF',
                          padding: '3px 8px',
                          borderRadius: '8px'
                        }}>
                          Volver ↺
                        </span>
                      </div>

                      {/* Explicación de la Realidad */}
                      <p style={{
                        fontSize: '1rem',
                        color: 'var(--color-black)',
                        lineHeight: 1.55,
                        fontWeight: 600,
                        marginBottom: '12px'
                      }}>
                        {item.fact}
                      </p>

                      {/* Evidencia médica */}
                      <div style={{
                        backgroundColor: 'rgba(92, 10, 26, 0.08)',
                        padding: '8px 12px',
                        borderRadius: '10px',
                        fontSize: '0.82rem',
                        color: 'var(--color-wine-red)',
                        fontWeight: 600
                      }}>
                        🔬 <strong>Evidencia:</strong> {item.scientificReason}
                      </div>
                    </div>

                    {/* Botón de voltear al pie de la cara trasera */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      paddingTop: '12px',
                      borderTop: '1px solid rgba(92, 10, 26, 0.15)',
                      marginTop: '12px'
                    }}>
                      <span style={{ fontSize: '0.82rem', color: 'var(--color-wine-red)', fontWeight: 700 }}>
                        ↺ Toca para girar al mito
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
