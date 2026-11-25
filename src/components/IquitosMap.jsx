import React, { useState } from 'react'
import { IQUITOS_LOCATIONS } from '../data/bloodData'

export default function IquitosMap() {
  const [selectedLocation, setSelectedLocation] = useState(IQUITOS_LOCATIONS[0])

  return (
    <section id="sedes" className="section-white">
      <div className="container">
        
        {/* Cabecera de la sección: Sedes y mapa de Iquitos */}
        <div className="section-header">
          <div className="section-badge">UBICACIONES EN LORETO</div>
          <h2 className="section-title">PUNTOS DE DONACIÓN EN IQUITOS</h2>
          <p className="section-subtitle">
            Conoce los bancos de sangre autorizados y módulos móviles donde puedes donar sangre en Iquitos de forma segura y cercana.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '36px',
          alignItems: 'stretch'
        }}>
          
          {/* Columna Izquierda: Mapa visual estilizado de Iquitos con marcadores interactivos */}
          <div style={{
            backgroundColor: 'var(--color-beige)',
            borderRadius: '24px',
            border: '2px solid var(--color-border)',
            padding: '24px',
            position: 'relative',
            minHeight: '440px',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: 'var(--shadow-card)'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '16px'
            }}>
              <span style={{ fontWeight: 800, color: 'var(--color-wine-red)', fontSize: '1.1rem' }}>
                🗺️ Mapa Esquemático de Iquitos
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', backgroundColor: 'var(--color-white)', padding: '4px 10px', borderRadius: '10px' }}>
                Río Amazonas & Itaya
              </span>
            </div>

            {/* Contenedor del mapa esquemático */}
            <div style={{
              position: 'relative',
              flexGrow: 1,
              backgroundColor: '#EBE2CD',
              borderRadius: '18px',
              overflow: 'hidden',
              border: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundImage: 'radial-gradient(#D6C9AE 1.5px, transparent 1.5px)',
              backgroundSize: '24px 24px'
            }}>
              {/* Siluetas de ríos representativas de Iquitos (Río Nanay, Amazonas, Itaya) */}
              <svg viewBox="0 0 500 350" style={{ position: 'absolute', width: '100%', height: '100%', opacity: 0.25, pointerEvents: 'none' }}>
                <path d="M 0 60 Q 150 120 280 80 T 500 40" fill="none" stroke="#2B6CB0" strokeWidth="24" strokeLinecap="round" />
                <path d="M 380 0 Q 320 180 440 350" fill="none" stroke="#2B6CB0" strokeWidth="32" strokeLinecap="round" />
                <text x="180" y="55" fill="#2B6CB0" fontSize="12" fontWeight="700">Río Nanay</text>
                <text x="390" y="240" fill="#2B6CB0" fontSize="14" fontWeight="700" transform="rotate(75, 390, 240)">Río Amazonas</text>
              </svg>

              {/* Marcadores interactivos sobre el mapa */}
              {IQUITOS_LOCATIONS.map((loc) => {
                const isSelected = selectedLocation.id === loc.id

                return (
                  <div
                    key={loc.id}
                    onClick={() => setSelectedLocation(loc)}
                    style={{
                      position: 'absolute',
                      left: loc.coords.x,
                      top: loc.coords.y,
                      transform: 'translate(-50%, -50%)',
                      cursor: 'pointer',
                      zIndex: isSelected ? 10 : 5,
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center'
                    }}>
                      {/* Pin interactivo */}
                      <div style={{
                        width: isSelected ? '46px' : '36px',
                        height: isSelected ? '46px' : '36px',
                        borderRadius: '50%',
                        backgroundColor: isSelected ? 'var(--color-blood-red)' : 'var(--color-wine-red)',
                        color: 'var(--color-white)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: isSelected ? '0 0 0 8px rgba(193, 39, 45, 0.25), 0 8px 18px rgba(0,0,0,0.2)' : '0 4px 10px rgba(0,0,0,0.15)',
                        border: '2px solid #FFFFFF',
                        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                      }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                        </svg>
                      </div>

                      {/* Etiqueta flotante */}
                      <span style={{
                        marginTop: '4px',
                        backgroundColor: 'var(--color-white)',
                        color: 'var(--color-black)',
                        fontWeight: 700,
                        fontSize: '0.72rem',
                        padding: '2px 8px',
                        borderRadius: '6px',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                        whiteSpace: 'nowrap',
                        border: isSelected ? '1px solid var(--color-blood-red)' : '1px solid var(--color-border)'
                      }}>
                        {loc.name.split(' ')[1] || loc.name.slice(0, 15)}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>

            <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginTop: '12px', textAlign: 'center' }}>
              ℹ️ Haz clic en los pines para ver los detalles y horarios de atención de cada sede.
            </p>
          </div>

          {/* Columna Derecha: Tarjeta de detalle de la sede seleccionada y lista rápida */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Detalle ampliado */}
            <div className="card-white" style={{
              borderLeft: '6px solid var(--color-blood-red)',
              borderRadius: '20px',
              padding: '30px'
            }}>
              <span style={{
                fontSize: '0.8rem',
                fontWeight: 700,
                color: 'var(--color-blood-red)',
                backgroundColor: 'rgba(193, 39, 45, 0.08)',
                padding: '4px 12px',
                borderRadius: '8px'
              }}>
                {selectedLocation.type}
              </span>

              <h3 style={{ fontSize: '1.45rem', color: 'var(--color-wine-red)', marginTop: '12px', marginBottom: '14px' }}>
                {selectedLocation.name}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.94rem', color: 'var(--color-text)' }}>
                <p>
                  <strong>📍 Dirección:</strong> {selectedLocation.address}
                </p>
                <p>
                  <strong>⏰ Horario:</strong> {selectedLocation.hours}
                </p>
                <p>
                  <strong>📞 Teléfono:</strong> {selectedLocation.phone}
                </p>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.88rem', fontStyle: 'italic', marginTop: '4px' }}>
                  💡 {selectedLocation.notes}
                </p>
              </div>

              <div style={{ marginTop: '22px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a 
                  href={selectedLocation.mapsUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ padding: '10px 22px', fontSize: '0.9rem', borderRadius: '9999px' }}
                >
                  Ver en Google Maps
                </a>
                <a 
                  href="#formulario"
                  className="btn-secondary"
                  style={{ padding: '9px 20px', fontSize: '0.9rem', borderRadius: '9999px' }}
                >
                  Agendar en este punto
                </a>
              </div>
            </div>

            {/* Selector de sedes en formato lista */}
            <div style={{
              backgroundColor: 'var(--color-beige-light)',
              borderRadius: '18px',
              padding: '16px',
              border: '1px solid var(--color-border)'
            }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-wine-red)', display: 'block', marginBottom: '10px' }}>
                Otras Sedes Disponibles:
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {IQUITOS_LOCATIONS.map(loc => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setSelectedLocation(loc)}
                    style={{
                      textAlign: 'left',
                      padding: '10px 14px',
                      borderRadius: '10px',
                      backgroundColor: selectedLocation.id === loc.id ? 'var(--color-white)' : 'transparent',
                      border: selectedLocation.id === loc.id ? '1px solid var(--color-blood-red)' : '1px solid transparent',
                      fontWeight: selectedLocation.id === loc.id ? 700 : 500,
                      color: selectedLocation.id === loc.id ? 'var(--color-wine-red)' : 'var(--color-text)',
                      fontSize: '0.9rem'
                    }}
                  >
                    📍 {loc.name}
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
