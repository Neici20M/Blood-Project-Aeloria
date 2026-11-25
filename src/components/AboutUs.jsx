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

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '48px',
          alignItems: 'center'
        }}>

          {/* Columna Izquierda: Tarjeta del Equipo */}
          <div className="card-white" style={{
            borderRadius: '24px',
            padding: '24px',
            textAlign: 'center'
          }}>
            <div style={{
              minHeight: '290px',
              borderRadius: '18px',
              background: 'linear-gradient(135deg, rgba(193, 39, 45, 0.08) 0%, rgba(92, 10, 26, 0.15) 100%)',
              border: '2px dashed var(--color-border)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '32px'
            }}>
              {/* Ilustración de equipo y solidaridad */}
              <div style={{
                width: '84px',
                height: '84px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-white)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-md)',
                marginBottom: '16px',
                color: 'var(--color-blood-red)'
              }}>
                <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>

              <h4 style={{ color: 'var(--color-wine-red)', fontSize: '1.3rem', marginBottom: '8px' }}>
                Equipo AELORIA
              </h4>
              <p style={{ color: 'var(--color-black)', fontSize: '0.96rem', maxWidth: '340px' }}>
                Liderado por <strong style={{ color: 'var(--color-blood-red)' }}>Jayla Lozano</strong> y <strong style={{ color: 'var(--color-blood-red)' }}>Neici Muñoz</strong>, comprometidas con transformar la salud pública en Iquitos.
              </p>

              <div style={{
                display: 'flex',
                gap: '8px',
                marginTop: '18px',
                flexWrap: 'wrap',
                justifyContent: 'center'
              }}>
                <span style={{ fontSize: '0.8rem', background: 'var(--color-white)', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, color: 'var(--color-black)', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>🎓 Científico</span>
                <span style={{ fontSize: '0.8rem', background: 'var(--color-white)', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, color: 'var(--color-black)', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>❤️ Emotivo</span>
                <span style={{ fontSize: '0.8rem', background: 'var(--color-white)', padding: '5px 12px', borderRadius: '12px', fontWeight: 700, color: 'var(--color-black)', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>🌴 Iquitos, Perú</span>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Texto del Wireframe y Botón "CONOCER MÁS" */}
          <div>
            <div style={{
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

            <p style={{
              fontSize: '1.05rem',
              color: 'var(--color-beige)',
              lineHeight: 1.7,
              marginBottom: '28px'
            }}>
              Nacemos con el objetivo de derribar las barreras de desinformación, miedos infundados y la falta de donantes altruistas. A través de tecnología amigable y educación científica rigurosa, construimos un puente entre quienes desean ayudar y los pacientes que libran una batalla decisiva cada día en la Amazonía peruana.
            </p>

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
