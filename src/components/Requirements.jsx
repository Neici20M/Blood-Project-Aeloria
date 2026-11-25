import React, { useState } from 'react'
import { DONATION_REQUIREMENTS } from '../data/bloodData'

export default function Requirements() {
  const [checkedItems, setCheckedItems] = useState({})

  const handleToggle = (id) => {
    setCheckedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }))
  }

  const totalReqs = DONATION_REQUIREMENTS.length
  const checkedCount = Object.values(checkedItems).filter(Boolean).length
  const isAllChecked = checkedCount === totalReqs

  return (
    <section id="requisitos" className="section-beige">
      <div className="container">
        
        {/* Cabecera del wireframe: 5. REQUISITOS PARA DONAR */}
        <div className="section-header">
          <div className="section-badge">CHECKLIST OFICIAL</div>
          <h2 className="section-title">REQUISITOS PARA DONAR</h2>
          <p className="section-subtitle">
            Verifica si eres un candidato idóneo para donar sangre. Marca cada casilla en nuestro autotest interactivo:
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          alignItems: 'center'
        }}>
          
          {/* Columna Izquierda: Casillas de verificación del wireframe */}
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {DONATION_REQUIREMENTS.map((req) => {
                const isChecked = !!checkedItems[req.id]

                return (
                  <label
                    key={req.id}
                    onClick={() => handleToggle(req.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '16px',
                      backgroundColor: isChecked ? 'rgba(193, 39, 45, 0.06)' : 'var(--color-white)',
                      border: isChecked ? '2px solid var(--color-blood-red)' : '1px solid var(--color-border)',
                      padding: '18px 20px',
                      borderRadius: '16px',
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                      boxShadow: 'var(--shadow-sm)'
                    }}
                  >
                    {/* Caja de chequeo personalizada grande */}
                    <div style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '8px',
                      border: isChecked ? '2px solid var(--color-blood-red)' : '2px solid var(--color-text-muted)',
                      backgroundColor: isChecked ? 'var(--color-blood-red)' : 'var(--color-white)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: '2px',
                      transition: 'all 0.2s ease'
                    }}>
                      {isChecked && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      )}
                    </div>

                    <div style={{ flexGrow: 1 }}>
                      <span style={{
                        display: 'block',
                        fontSize: '1.05rem',
                        fontWeight: 700,
                        color: isChecked ? 'var(--color-wine-red)' : 'var(--color-black)',
                        marginBottom: '4px'
                      }}>
                        {req.text}
                      </span>
                      <span style={{ fontSize: '0.86rem', color: 'var(--color-text-muted)', lineHeight: 1.4 }}>
                        {req.detail}
                      </span>
                    </div>
                  </label>
                )
              })}
            </div>

            {/* Medidor de progreso del checklist */}
            <div style={{
              marginTop: '24px',
              padding: '18px 22px',
              backgroundColor: 'var(--color-white)',
              borderRadius: '16px',
              border: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px'
            }}>
              <div>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-wine-red)' }}>
                  Cumples {checkedCount} de {totalReqs} requisitos
                </span>
                <div style={{ width: '180px', height: '8px', backgroundColor: 'var(--color-border)', borderRadius: '4px', marginTop: '6px', overflow: 'hidden' }}>
                  <div style={{
                    width: `${(checkedCount / totalReqs) * 100}%`,
                    height: '100%',
                    backgroundColor: isAllChecked ? 'var(--color-blood-red)' : 'var(--color-wine-red)',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              </div>

              {isAllChecked ? (
                <span style={{
                  color: 'var(--color-white)',
                  backgroundColor: '#2E7D32',
                  padding: '6px 16px',
                  borderRadius: '9999px',
                  fontWeight: 700,
                  fontSize: '0.88rem'
                }}>
                  🎉 ¡Eres 100% apto para donar!
                </span>
              ) : (
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                  Marca todas las casillas para confirmar
                </span>
              )}
            </div>
          </div>

          {/* Columna Derecha: Imagen/Ilustración según wireframe */}
          <div style={{
            backgroundColor: 'var(--color-white)',
            borderRadius: '24px',
            padding: '36px',
            border: '2px solid var(--color-border)',
            boxShadow: 'var(--shadow-card)',
            textAlign: 'center'
          }}>
            <div style={{
              width: '100%',
              minHeight: '260px',
              backgroundColor: 'var(--color-beige-light)',
              borderRadius: '18px',
              border: '2px dashed var(--color-border)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
              marginBottom: '24px'
            }}>
              <div style={{
                width: '76px',
                height: '76px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-white)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-md)',
                color: 'var(--color-blood-red)',
                marginBottom: '16px'
              }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                  <polyline points="10 9 9 9 8 9"/>
                </svg>
              </div>

              <h4 style={{ color: 'var(--color-wine-red)', fontSize: '1.25rem', marginBottom: '8px' }}>
                Evaluación Segura y Personal
              </h4>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', maxWidth: '320px', lineHeight: 1.5 }}>
                No te preocupes si tienes dudas: antes de cada extracción médica, un doctor del banco de sangre te realizará una entrevista confidencial para garantizar tu bienestar.
              </p>
            </div>

            <a href="#formulario" className="btn-primary" style={{ width: '100%', borderRadius: '9999px' }}>
              Confirmar mi Asistencia como Donante
            </a>
          </div>

        </div>

      </div>
    </section>
  )
}
