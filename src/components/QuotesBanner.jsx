import React, { useState } from 'react'
import { MOTIVATIONAL_QUOTES } from '../data/bloodData'

export default function QuotesBanner() {
  const [currentQuote, setCurrentQuote] = useState(0)

  const handleNext = () => {
    setCurrentQuote((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length)
  }

  const handlePrev = () => {
    setCurrentQuote((prev) => (prev - 1 + MOTIVATIONAL_QUOTES.length) % MOTIVATIONAL_QUOTES.length)
  }

  const quote = MOTIVATIONAL_QUOTES[currentQuote]

  return (
    <section className="section-white" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        
        <div className="quotes-card" style={{
          backgroundColor: 'var(--color-wine-red)',
          borderRadius: '32px',
          padding: '54px 40px',
          color: 'var(--color-white)',
          position: 'relative',
          boxShadow: 'var(--shadow-lg)',
          textAlign: 'center'
        }}>
          {/* Símbolo de comillas gigante decorativo */}
          <div className="quotes-decor-mark" style={{
            position: 'absolute',
            top: '20px',
            left: '30px',
            fontSize: '8rem',
            lineHeight: 1,
            color: 'rgba(255, 255, 255, 0.08)',
            fontFamily: 'serif',
            pointerEvents: 'none'
          }}>
            “
          </div>

          <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
            <span style={{
              display: 'inline-block',
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              color: 'var(--color-beige)',
              fontSize: '0.82rem',
              fontWeight: 800,
              padding: '6px 16px',
              borderRadius: '9999px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '24px'
            }}>
              VOZ DE INSPIRACIÓN
            </span>

            <blockquote style={{
              fontSize: 'clamp(1.3rem, 3.2vw, 1.9rem)',
              fontWeight: 600,
              lineHeight: 1.5,
              marginBottom: '24px',
              fontStyle: 'italic',
              color: 'var(--color-white)'
            }}>
              “{quote.quote}”
            </blockquote>

            <cite style={{
              display: 'block',
              fontSize: '1rem',
              fontWeight: 700,
              color: 'var(--color-beige)',
              letterSpacing: '0.04em'
            }}>
              — {quote.author}
            </cite>

            {/* Controles del carrusel */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
              marginTop: '32px'
            }}>
              <button
                type="button"
                onClick={handlePrev}
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                aria-label="Frase anterior"
              >
                ‹
              </button>

              <div style={{ display: 'flex', gap: '8px' }}>
                {MOTIVATIONAL_QUOTES.map((_, idx) => (
                  <span
                    key={idx}
                    onClick={() => setCurrentQuote(idx)}
                    style={{
                      width: idx === currentQuote ? '24px' : '8px',
                      height: '8px',
                      borderRadius: '4px',
                      backgroundColor: idx === currentQuote ? 'var(--color-beige)' : 'rgba(255, 255, 255, 0.3)',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                aria-label="Siguiente frase"
              >
                ›
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
