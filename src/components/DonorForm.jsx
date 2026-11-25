import React, { useState } from 'react'
import { IQUITOS_LOCATIONS } from '../data/bloodData'

export default function DonorForm() {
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
    <section id="formulario" className="section-beige" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Cabecera del formulario de donante */}
        <div className="section-header">
          <div className="section-badge">REGISTRO DE HÉROES</div>
          <h2 className="section-title">QUIERO SER DONANTE</h2>
          <p className="section-subtitle">
            Regístrate voluntariamente en el registro de donantes solidarios de AELORIA y recibe tu carnet digital de compromiso.
          </p>
        </div>

        <div style={{
          maxWidth: '780px',
          margin: '0 auto',
          backgroundColor: 'var(--color-white)',
          borderRadius: '28px',
          padding: '40px 36px',
          boxShadow: 'var(--shadow-card)',
          border: '1px solid var(--color-border)'
        }}>

          {!submitted ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '20px'
              }}>
                
                {/* Nombre Completo */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.92rem', fontWeight: 700, color: 'var(--color-wine-red)', marginBottom: '8px' }}>
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Ej. Juan Pérez Ruiz"
                    style={{
                      width: '100%',
                      padding: '13px 18px',
                      borderRadius: '12px',
                      border: '1.5px solid var(--color-border)',
                      fontSize: '0.98rem',
                      fontFamily: 'inherit',
                      outline: 'none',
                      backgroundColor: 'var(--color-beige-light)'
                    }}
                  />
                </div>

                {/* DNI o Documento */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.92rem', fontWeight: 700, color: 'var(--color-wine-red)', marginBottom: '8px' }}>
                    DNI / Documento de Identidad *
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
                      padding: '13px 18px',
                      borderRadius: '12px',
                      border: '1.5px solid var(--color-border)',
                      fontSize: '0.98rem',
                      fontFamily: 'inherit',
                      outline: 'none',
                      backgroundColor: 'var(--color-beige-light)'
                    }}
                  />
                </div>

                {/* Edad */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.92rem', fontWeight: 700, color: 'var(--color-wine-red)', marginBottom: '8px' }}>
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
                      padding: '13px 18px',
                      borderRadius: '12px',
                      border: '1.5px solid var(--color-border)',
                      fontSize: '0.98rem',
                      fontFamily: 'inherit',
                      outline: 'none',
                      backgroundColor: 'var(--color-beige-light)'
                    }}
                  />
                </div>

                {/* Tipo de Sangre */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.92rem', fontWeight: 700, color: 'var(--color-wine-red)', marginBottom: '8px' }}>
                    Grupo Sanguíneo y Factor Rh
                  </label>
                  <select
                    name="bloodType"
                    value={formData.bloodType}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '13px 18px',
                      borderRadius: '12px',
                      border: '1.5px solid var(--color-border)',
                      fontSize: '0.98rem',
                      fontFamily: 'inherit',
                      outline: 'none',
                      backgroundColor: 'var(--color-beige-light)'
                    }}
                  >
                    <option value="O+">O Positivo (O+) - Más solicitado</option>
                    <option value="O-">O Negativo (O-) - Donante Universal</option>
                    <option value="A+">A Positivo (A+)</option>
                    <option value="A-">A Negativo (A-)</option>
                    <option value="B+">B Positivo (B+)</option>
                    <option value="B-">B Negativo (B-)</option>
                    <option value="AB+">AB Positivo (AB+)</option>
                    <option value="AB-">AB Negativo (AB-)</option>
                    <option value="Desconocido">Aún no lo sé (me lo dirán en el chequeo)</option>
                  </select>
                </div>

                {/* Teléfono / WhatsApp */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.92rem', fontWeight: 700, color: 'var(--color-wine-red)', marginBottom: '8px' }}>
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
                      padding: '13px 18px',
                      borderRadius: '12px',
                      border: '1.5px solid var(--color-border)',
                      fontSize: '0.98rem',
                      fontFamily: 'inherit',
                      outline: 'none',
                      backgroundColor: 'var(--color-beige-light)'
                    }}
                  />
                </div>

                {/* Correo Electrónico */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.92rem', fontWeight: 700, color: 'var(--color-wine-red)', marginBottom: '8px' }}>
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="correo@ejemplo.com"
                    style={{
                      width: '100%',
                      padding: '13px 18px',
                      borderRadius: '12px',
                      border: '1.5px solid var(--color-border)',
                      fontSize: '0.98rem',
                      fontFamily: 'inherit',
                      outline: 'none',
                      backgroundColor: 'var(--color-beige-light)'
                    }}
                  />
                </div>

                {/* Sede preferida en Iquitos */}
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ display: 'block', fontSize: '0.92rem', fontWeight: 700, color: 'var(--color-wine-red)', marginBottom: '8px' }}>
                    Sede Preferida en Iquitos
                  </label>
                  <select
                    name="preferredLocation"
                    value={formData.preferredLocation}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '13px 18px',
                      borderRadius: '12px',
                      border: '1.5px solid var(--color-border)',
                      fontSize: '0.98rem',
                      fontFamily: 'inherit',
                      outline: 'none',
                      backgroundColor: 'var(--color-beige-light)'
                    }}
                  >
                    {IQUITOS_LOCATIONS.map(loc => (
                      <option key={loc.id} value={loc.name}>
                        {loc.name} - ({loc.address})
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              {/* Declaración de consentimiento informado */}
              <div style={{
                backgroundColor: 'var(--color-beige-light)',
                padding: '14px 18px',
                borderRadius: '12px',
                fontSize: '0.86rem',
                color: 'var(--color-text-muted)',
                lineHeight: 1.5
              }}>
                🔒 Tus datos están protegidos bajo estricta confidencialidad médica y serán utilizados exclusivamente para coordinar tu donación voluntaria en Iquitos con el equipo de Aeloria.
              </div>

              {/* Botón de Enviar */}
              <button
                type="submit"
                className="btn-primary"
                style={{
                  width: '100%',
                  padding: '16px',
                  fontSize: '1.15rem',
                  borderRadius: '9999px',
                  marginTop: '10px'
                }}
              >
                Generar mi Carnet de Donante y Registrarme
              </button>

            </form>
          ) : (
            /* Vista de Éxito: Carnet Digital de Donante */
            <div style={{ textAlign: 'center', animation: 'floatGentle 0.4s ease' }}>
              <div style={{
                width: '74px',
                height: '74px',
                borderRadius: '50%',
                backgroundColor: '#2E7D32',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px auto',
                boxShadow: '0 8px 20px rgba(46, 125, 50, 0.3)'
              }}>
                <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>

              <h3 style={{ fontSize: '1.85rem', color: 'var(--color-wine-red)', marginBottom: '8px' }}>
                ¡Felicitaciones, {formData.fullName}!
              </h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '1.05rem', marginBottom: '28px' }}>
                Tu registro voluntario ha sido generado con éxito. Te presentamos tu carnet oficial de donante Aeloria:
              </p>

              {/* Tarjeta carnet digital */}
              <div style={{
                maxWidth: '460px',
                margin: '0 auto 28px auto',
                background: 'linear-gradient(135deg, #C1272D 0%, #5C0A1A 100%)',
                borderRadius: '24px',
                padding: '28px',
                color: '#FFFFFF',
                textAlign: 'left',
                boxShadow: '0 16px 36px rgba(92, 10, 26, 0.35)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <span style={{ fontWeight: 800, letterSpacing: '0.1em', fontSize: '0.85rem' }}>
                    BLOOD PROJECT • AELORIA
                  </span>
                  <span style={{ fontSize: '0.75rem', backgroundColor: 'rgba(255,255,255,0.2)', padding: '3px 10px', borderRadius: '8px' }}>
                    DONANTE VOLUNTARIO
                  </span>
                </div>

                <div style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '4px' }}>
                  {formData.fullName}
                </div>
                <div style={{ fontSize: '0.85rem', opacity: 0.85, marginBottom: '18px' }}>
                  DNI: {formData.dni} • Edad: {formData.age} años
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.25)', paddingTop: '14px' }}>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.72rem', opacity: 0.8 }}>GRUPO SANGUÍNEO</span>
                    <span style={{ fontSize: '1.4rem', fontWeight: 900 }}>{formData.bloodType}</span>
                  </div>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.72rem', opacity: 0.8 }}>SEDE ASIGNADA</span>
                    <span style={{ fontSize: '0.86rem', fontWeight: 700 }}>Iquitos Central</span>
                  </div>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.72rem', opacity: 0.8 }}>FOLIO</span>
                    <span style={{ fontSize: '0.86rem', fontWeight: 700 }}>#BP-{Math.floor(1000 + Math.random() * 9000)}</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-secondary"
                  style={{ borderRadius: '9999px', padding: '12px 28px' }}
                >
                  🖨️ Imprimir Carnet
                </button>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-outline"
                  style={{ borderRadius: '9999px', padding: '12px 28px' }}
                >
                  Registrar a otro donante
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  )
}
