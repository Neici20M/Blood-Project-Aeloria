import React, { useState } from 'react'

export default function AboutUs() {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <section id="sobre-nosotros" className="section-white">
      <div className="container">
        
        {/* Título de sección según wireframe: 3. SOBRE NOSOTROS */}
        <div className="section-header">
          <div className="section-badge">NUESTRO PROPÓSITO</div>
          <h2 className="section-title">SOBRE NOSOTROS</h2>
          <p className="section-subtitle">
            Conoce el corazón detrás de esta iniciativa que une ciencia, juventud y empatía por la vida.
          </p>
        </div>

        <div className="responsive-grid-2" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '48px',
          alignItems: 'center'
        }}>

          {/* Columna Izquierda: Tarjeta del Equipo con la imagen oficial de Aeloria */}
          <div className="card-white" style={{
            borderRadius: '26px',
            padding: '24px',
            textAlign: 'center',
            boxShadow: '0 16px 36px rgba(0, 0, 0, 0.45)'
          }}>
            {/* Imagen del Equipo Aeloria subida por el usuario */}
            <div style={{
              position: 'relative',
              borderRadius: '20px',
              overflow: 'hidden',
              marginBottom: '20px',
              border: '2px solid rgba(193, 39, 45, 0.2)',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)'
            }}>
              <img 
                src="/equipo-aeloria.jpg" 
                alt="Equipo AELORIA" 
                style={{
                  width: '100%',
                  maxHeight: '270px',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'transform 0.4s ease'
                }}
              />
              
              {/* Badge flotante en la imagen */}
              <div style={{
                position: 'absolute',
                bottom: '12px',
                left: '12px',
                backgroundColor: 'rgba(92, 10, 26, 0.88)',
                color: '#FFFFFF',
                fontSize: '0.78rem',
                fontWeight: 800,
                padding: '5px 14px',
                borderRadius: '8px',
                backdropFilter: 'blur(6px)',
                letterSpacing: '0.04em'
              }}>
                AELORIA INICIATIVA
              </div>
            </div>

            <h4 style={{ color: 'var(--color-wine-red)', fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px' }}>
              Equipo AELORIA
            </h4>
            
            <p style={{ color: 'var(--color-black)', fontSize: '0.98rem', maxWidth: '360px', margin: '0 auto 16px auto', lineHeight: 1.5 }}>
              Liderado por <strong style={{ color: 'var(--color-blood-red)' }}>Jayla Lozano</strong> y <strong style={{ color: 'var(--color-blood-red)' }}>Neici Muñoz</strong>, comprometidas con transformar la salud pública en Iquitos.
            </p>

            <div style={{
              display: 'flex',
              gap: '8px',
              flexWrap: 'wrap',
              justifyContent: 'center'
            }}>
              <span style={{ fontSize: '0.8rem', background: 'var(--color-beige-light)', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, color: 'var(--color-wine-red)', border: '1px solid var(--color-border)' }}>🎓 Científico</span>
              <span style={{ fontSize: '0.8rem', background: 'var(--color-beige-light)', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, color: 'var(--color-blood-red)', border: '1px solid var(--color-border)' }}>❤️ Emotivo</span>
              <span style={{ fontSize: '0.8rem', background: 'var(--color-beige-light)', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, color: 'var(--color-black)', border: '1px solid var(--color-border)' }}>🌴 Iquitos, Perú</span>
            </div>
          </div>

          {/* Columna Derecha: Texto del Wireframe y Botón "CONOCER MÁS" */}
          <div>
            <div className="about-quote-box" style={{
              backgroundColor: '#FFFFFF',
              borderLeft: '6px solid var(--color-blood-red)',
              padding: '26px 30px',
              borderRadius: '0 20px 20px 0',
              marginBottom: '26px',
              boxShadow: '0 10px 28px rgba(0, 0, 0, 0.35)'
            }}>
              <p style={{
                fontSize: '1.22rem',
                lineHeight: 1.7,
                color: 'var(--color-black)',
                fontWeight: 600
              }}>
                <strong>Blood Project</strong> es una iniciativa de <strong>AELORIA</strong> que promueve la donación voluntaria de sangre. Nuestro compromiso es informar, sensibilizar y unir a la comunidad para salvar vidas.
              </p>
            </div>

            <div className="about-desc-box" style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '20px',
              padding: '24px 28px',
              border: '1.5px solid rgba(0, 0, 0, 0.08)',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
              marginBottom: '28px'
            }}>
              <p style={{
                fontSize: '1.05rem',
                color: '#111111',
                lineHeight: 1.7,
                margin: 0
              }}>
                Nacemos con el objetivo de derribar las barreras de desinformación, miedos infundados y la falta de donantes altruistas. A través de tecnología amigable y educación científica rigurosa, construimos un puente entre quienes desean ayudar y los pacientes que libran una batalla decisiva cada día en la Amazonía peruana.
              </p>
            </div>

            {/* BOTÓN CONOCER MÁS DEL WIREFRAME */}
            <button 
              type="button"
              onClick={() => setShowDetails(!showDetails)}
              className="btn-secondary"
              style={{
                borderRadius: '9999px',
                padding: '14px 34px',
                fontSize: '1rem',
                letterSpacing: '0.04em'
              }}
            >
              {showDetails ? 'VER MENOS' : 'CONOCER MÁS'}
              <svg 
                width="18" 
                height="18" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                style={{
                  transform: showDetails ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.3s ease'
                }}
              >
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>

            {/* Desplegable interactivo de Conocer Más */}
            {showDetails && (
              <div style={{
                marginTop: '28px',
                padding: '26px',
                backgroundColor: '#FFFFFF',
                color: '#111111',
                borderRadius: '20px',
                border: '2px solid rgba(255, 255, 255, 0.8)',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.45)',
                animation: 'floatGentle 0.4s ease'
              }}>
                <h4 style={{ color: 'var(--color-wine-red)', marginBottom: '10px', fontSize: '1.2rem', fontWeight: 800 }}>
                  Nuestra Misión y Visión
                </h4>
                <p style={{ fontSize: '0.96rem', color: '#222222', marginBottom: '10px' }}>
                  <strong>Misión:</strong> Fomentar una cultura sólida de donación voluntaria recurrente y no remunerada en Iquitos, garantizando abastecimiento seguro en bancos de sangre locales.
                </p>
                <p style={{ fontSize: '0.96rem', color: '#222222' }}>
                  <strong>Visión:</strong> Ser el movimiento juvenil y científico referente en la región Loreto que logre alcanzar la meta de 0 muertes maternas e infantiles por falta de sangre en los hospitales públicos.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  )
}
