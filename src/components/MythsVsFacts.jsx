import React, { useState, useRef } from 'react'
import { MYTHS_AND_FACTS } from '../data/bloodData'
import MobileCarouselNav from './MobileCarouselNav'

export default function MythsVsFacts() {
  const [flippedCards, setFlippedCards] = useState({})
  const mythsTrackRef = useRef(null)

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
    <section 
      id="mitos" 
      className="myths-section"
      style={{ 
        paddingTop: '90px', 
        paddingBottom: '100px',
        background: 'linear-gradient(165deg, #5C0A1A 0%, #3F0511 60%, #2A030A 100%)',
        color: '#FFFFFF',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Círculos decorativos de fondo con iluminación suave */}
      <div style={{
        position: 'absolute',
        top: '-15%',
        right: '-10%',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(193, 39, 45, 0.25) 0%, rgba(92, 10, 26, 0) 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{
        position: 'absolute',
        bottom: '-15%',
        left: '-10%',
        width: '450px',
        height: '450px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(193, 39, 45, 0.2) 0%, rgba(92, 10, 26, 0) 70%)',
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        
        {/* Cabecera de sección sobre fondo rojo oscuro */}
        <div className="section-header" style={{ marginBottom: '48px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            color: 'var(--color-beige)',
            padding: '6px 18px',
            borderRadius: '9999px',
            fontSize: '0.84rem',
            fontWeight: 800,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '14px',
            backdropFilter: 'blur(4px)'
          }}>
            🔄 INTERACTIVO EN 3D
          </div>

          <h2 style={{
            fontSize: 'clamp(2rem, 4.5vw, 2.9rem)',
            color: '#FFFFFF',
            fontWeight: 900,
            marginBottom: '14px',
            letterSpacing: '-0.02em'
          }}>
            MITOS Y VERDADES SOBRE DONAR SANGRE
          </h2>

          <p style={{
            fontSize: '1.12rem',
            color: 'var(--color-beige)',
            lineHeight: 1.6,
            maxWidth: '720px',
            margin: '0 auto'
          }}>
            Haz clic en cada tarjeta para <strong>girarla en 3D</strong> y descubrir la realidad médica detrás de cada creencia popular.
          </p>

          <div style={{ marginTop: '22px' }}>
            <button
              type="button"
              onClick={flipAll}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                color: '#FFFFFF',
                border: '1.5px solid rgba(255, 255, 255, 0.4)',
                borderRadius: '9999px',
                padding: '9px 24px',
                fontSize: '0.9rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                transition: 'all 0.25s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#FFFFFF'
                e.currentTarget.style.color = 'var(--color-wine-red)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.12)'
                e.currentTarget.style.color = '#FFFFFF'
              }}
            >
              <span>🔄</span> Girar todas las tarjetas a la vez
            </button>
          </div>
        </div>

        {/* Grid de Tarjetas 3D Giratorias (Flip Cards) */}
        <div
          ref={mythsTrackRef}
          className="responsive-grid-cards mobile-carousel-track"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '28px'
          }}
        >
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
                {/* Contenedor Interior 3D usando Grid para adaptar altura sin recortar texto */}
                <div style={{
                  display: 'grid',
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  transformStyle: 'preserve-3d',
                  transition: 'transform 0.65s cubic-bezier(0.34, 1.3, 0.64, 1)',
                  transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                }}>
                  
                  {/* ========================================================
                      CARA FRONTAL: EL MITO (Tarjeta Blanca de Alto Contraste)
                     ======================================================== */}
                  <div className="myth-card-face" style={{
                    gridArea: '1 / 1',
                    width: '100%',
                    height: '100%',
                    minHeight: '290px',
                    transform: 'rotateY(0deg)',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    backgroundColor: 'var(--color-white)',
                    borderRadius: '24px',
                    padding: '30px 26px',
                    border: '2px solid rgba(255, 255, 255, 0.8)',
                    boxShadow: '0 12px 30px rgba(0, 0, 0, 0.25)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxSizing: 'border-box'
                  }}>
                    <div>
                      {/* Header del Frente */}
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
                          Toca para girar ↻
                        </span>
                      </div>

                      {/* Texto del Mito */}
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

                    {/* Botón visual de instrucción */}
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
                      CARA TRASERA: LA REALIDAD (FONDO CLARO, LETRAS NEGRAS)
                     ======================================================== */}
                  <div className="myth-card-face" style={{
                    gridArea: '1 / 1',
                    width: '100%',
                    height: '100%',
                    minHeight: '290px',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    backgroundColor: '#FFFFFF',
                    borderRadius: '24px',
                    padding: '30px 26px',
                    border: '2px solid rgba(46, 125, 50, 0.4)',
                    boxShadow: '0 16px 36px rgba(0, 0, 0, 0.35)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxSizing: 'border-box'
                  }}>
                    <div>
                      {/* Header de la Cara Trasera */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '14px'
                      }}>
                        <span style={{
                          backgroundColor: 'rgba(46, 125, 50, 0.12)',
                          color: '#1B5E20',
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
                          color: '#1B5E20',
                          fontWeight: 700,
                          backgroundColor: '#F0FDF4',
                          padding: '3px 8px',
                          borderRadius: '8px',
                          border: '1px solid rgba(46, 125, 50, 0.2)'
                        }}>
                          Volver ↺
                        </span>
                      </div>

                      {/* Explicación de la Realidad en letras negras de alta legibilidad */}
                      <p style={{
                        fontSize: '1.02rem',
                        color: '#111111',
                        lineHeight: 1.6,
                        fontWeight: 700,
                        marginBottom: '12px'
                      }}>
                        {item.fact}
                      </p>

                      {/* Evidencia médica con fondo claro y texto oscuro */}
                      <div style={{
                        backgroundColor: '#F8FAFC',
                        padding: '10px 14px',
                        borderRadius: '12px',
                        fontSize: '0.86rem',
                        color: '#222222',
                        lineHeight: 1.5,
                        fontWeight: 500,
                        border: '1px solid #E2E8F0'
                      }}>
                        🔬 <strong style={{ color: '#0F172A' }}>Evidencia médica:</strong> {item.scientificReason}
                      </div>
                    </div>

                    {/* Botón de voltear al pie */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      paddingTop: '12px',
                      borderTop: '1px solid #EEEEEE',
                      marginTop: '12px'
                    }}>
                      <span style={{ fontSize: '0.82rem', color: '#1B5E20', fontWeight: 800 }}>
                        ↺ Toca para girar al mito
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            )
          })}
        </div>
        <MobileCarouselNav trackRef={mythsTrackRef} itemCount={MYTHS_AND_FACTS.length} darkBg={true} />

      </div>
    </section>
  )
}
