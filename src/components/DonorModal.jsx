import React, { useState, useEffect } from 'react'
import { IQUITOS_LOCATIONS } from '../data/bloodData'

export default function DonorModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    fullName: '',
    dni: '',
    age: '',
    bloodType: 'O+',
    phone: '',
    email: '',
    preferredLocation: IQUITOS_LOCATIONS[0].name,
    tentativeDate: ''
  })

  const [submitted, setSubmitted] = useState(false)

  // Cerrar con tecla Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // Bloquear scroll de la página cuando el modal está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.fullName || !formData.dni || !formData.phone) {
      alert('Por favor completa tus datos principales para generar tu carnet.')
      return
    }
    setSubmitted(true)
  }

  return (
    <div className="donor-modal-overlay" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(17, 17, 17, 0.72)',
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      overflowY: 'auto'
    }}
    onClick={onClose}
    >
      {/* Contenedor Flotante ("Globo Aparte para el Registro") */}
      <div 
        className="donor-modal-card"
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '28px',
          maxWidth: '680px',
          width: '100%',
          maxHeight: '92vh',
          overflowY: 'auto',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.35)',
          border: '2px solid var(--color-wine-red)',
          padding: '36px 32px',
          position: 'relative',
          animation: 'floatGentle 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botón de cierre X */}
        <button
          type="button"
          className="donor-modal-close"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-beige)',
            border: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-wine-red)',
            fontSize: '1.2rem',
            fontWeight: 800,
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          aria-label="Cerrar ventana"
        >
          ✕
        </button>

        {/* Encabezado del Globo de Registro */}
        <div className="donor-modal-header" style={{ textAlign: 'center', marginBottom: '26px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: 'rgba(193, 39, 45, 0.1)',
            color: 'var(--color-blood-red)',
            padding: '5px 14px',
            borderRadius: '9999px',
            fontSize: '0.82rem',
            fontWeight: 800,
            marginBottom: '10px'
          }}>
            🩸 VENTANA DE REGISTRO OFICIAL
          </div>
          <h3 style={{ fontSize: '1.8rem', color: 'var(--color-wine-red)', fontWeight: 800, marginBottom: '6px' }}>
            Quiero ser Donante de Sangre
          </h3>
          <p style={{ fontSize: '0.94rem', color: 'var(--color-text-muted)' }}>
            Completa tus datos en este globo de registro de Aeloria y genera tu carnet digital voluntario.
          </p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div className="responsive-grid-modal" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '16px'
            }}>
              
              {/* Nombre Completo */}
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-wine-red)', marginBottom: '6px' }}>
                  Nombre y Apellidos *
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Ej. Juan Pérez"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    border: '1.5px solid var(--color-border)',
                    fontSize: '0.95rem',
                    backgroundColor: 'var(--color-beige-light)',
                    outline: 'none'
                  }}
                />
              </div>

              {/* DNI */}
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-wine-red)', marginBottom: '6px' }}>
                  DNI / Documento *
                </label>
                <input
                  type="text"
                  name="dni"
                  required
                  maxLength={12}
                  value={formData.dni}
                  onChange={handleChange}
                  placeholder="Número de DNI"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    border: '1.5px solid var(--color-border)',
                    fontSize: '0.95rem',
                    backgroundColor: 'var(--color-beige-light)',
                    outline: 'none'
                  }}
                />
              </div>

              {/* Edad */}
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-wine-red)', marginBottom: '6px' }}>
                  Edad (18 a 65 años) *
                </label>
                <input
                  type="number"
                  name="age"
                  min="18"
                  max="65"
                  required
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Tu edad"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    border: '1.5px solid var(--color-border)',
                    fontSize: '0.95rem',
                    backgroundColor: 'var(--color-beige-light)',
                    outline: 'none'
                  }}
                />
              </div>

              {/* Grupo Sanguíneo */}
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-wine-red)', marginBottom: '6px' }}>
                  Grupo Sanguíneo
                </label>
                <select
                  name="bloodType"
                  value={formData.bloodType}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    border: '1.5px solid var(--color-border)',
                    fontSize: '0.95rem',
                    backgroundColor: 'var(--color-beige-light)',
                    outline: 'none'
                  }}
                >
                  <option value="O+">O Positivo (O+)</option>
                  <option value="O-">O Negativo (O-)</option>
                  <option value="A+">A Positivo (A+)</option>
                  <option value="A-">A Negativo (A-)</option>
                  <option value="B+">B Positivo (B+)</option>
                  <option value="B-">B Negativo (B-)</option>
                  <option value="AB+">AB Positivo (AB+)</option>
                  <option value="AB-">AB Negativo (AB-)</option>
                  <option value="Por confirmar">No lo sé aún</option>
                </select>
              </div>

              {/* Teléfono / WhatsApp */}
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-wine-red)', marginBottom: '6px' }}>
                  Teléfono / WhatsApp *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Ej. 965 123 456"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    border: '1.5px solid var(--color-border)',
                    fontSize: '0.95rem',
                    backgroundColor: 'var(--color-beige-light)',
                    outline: 'none'
                  }}
                />
              </div>

              {/* Correo Electrónico */}
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-wine-red)', marginBottom: '6px' }}>
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="tucorreo@ejemplo.com"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    border: '1.5px solid var(--color-border)',
                    fontSize: '0.95rem',
                    backgroundColor: 'var(--color-beige-light)',
                    outline: 'none'
                  }}
                />
              </div>

              {/* Sede preferida */}
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-wine-red)', marginBottom: '6px' }}>
                  Sede Preferida en Iquitos
                </label>
                <select
                  name="preferredLocation"
                  value={formData.preferredLocation}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    border: '1.5px solid var(--color-border)',
                    fontSize: '0.95rem',
                    backgroundColor: 'var(--color-beige-light)',
                    outline: 'none'
                  }}
                >
                  {IQUITOS_LOCATIONS.map(loc => (
                    <option key={loc.id} value={loc.name}>
                      {loc.name}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{
                width: '100%',
                padding: '15px',
                fontSize: '1.08rem',
                borderRadius: '9999px',
                marginTop: '10px'
              }}
            >
              Completar Registro y Generar Carnet Digital
            </button>
          </form>
        ) : (
          /* Carnet Digital de Donante dentro del Globo */
          <div style={{ textAlign: 'center' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: '#2E7D32',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px auto'
            }}>
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>

            <h4 style={{ fontSize: '1.6rem', color: 'var(--color-wine-red)', marginBottom: '6px' }}>
              ¡Carnet Generado con Éxito!
            </h4>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', marginBottom: '22px' }}>
              Gracias, <strong>{formData.fullName}</strong>. Ya estás registrado en la red solidaria de Iquitos:
            </p>

            <div style={{
              background: 'linear-gradient(135deg, #C1272D 0%, #5C0A1A 100%)',
              borderRadius: '20px',
              padding: '24px',
              color: '#FFFFFF',
              textAlign: 'left',
              marginBottom: '24px',
              boxShadow: '0 12px 28px rgba(92, 10, 26, 0.3)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px' }}>
                <span style={{ fontWeight: 800, fontSize: '0.8rem', letterSpacing: '0.08em' }}>BLOOD PROJECT • AELORIA</span>
                <span style={{ fontSize: '0.72rem', background: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: '6px' }}>DONANTE</span>
              </div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>{formData.fullName}</div>
              <div style={{ fontSize: '0.84rem', opacity: 0.85, marginBottom: '14px' }}>DNI: {formData.dni} • {formData.age} años</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.25)', paddingTop: '10px' }}>
                <div>
                  <span style={{ display: 'block', fontSize: '0.7rem', opacity: 0.8 }}>GRUPO</span>
                  <span style={{ fontSize: '1.25rem', fontWeight: 900 }}>{formData.bloodType}</span>
                </div>
                <div>
                  <span style={{ display: 'block', fontSize: '0.7rem', opacity: 0.8 }}>SEDE</span>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>Iquitos</span>
                </div>
                <div>
                  <span style={{ display: 'block', fontSize: '0.7rem', opacity: 0.8 }}>FOLIO</span>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>#AEL-{Math.floor(1000 + Math.random() * 9000)}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-secondary"
                style={{ borderRadius: '9999px', padding: '10px 24px', fontSize: '0.9rem' }}
              >
                🖨️ Imprimir
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn-primary"
                style={{ borderRadius: '9999px', padding: '10px 24px', fontSize: '0.9rem' }}
              >
                Listo, Cerrar Globo
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
