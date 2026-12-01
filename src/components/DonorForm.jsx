import React from 'react'

export default function DonorForm({ onOpenDonorModal }) {
  return (
    <section id="formulario" className="section-beige" style={{ position: 'relative' }}>
      <div className="container">
        
        <div className="donor-form-card" style={{
          maxWidth: '820px',
          margin: '0 auto',
          backgroundColor: 'var(--color-white)',
          borderRadius: '28px',
          padding: '48px 36px',
          boxShadow: 'var(--shadow-card)',
          border: '2px solid var(--color-border)',
          textAlign: 'center'
        }}>
          
          <div style={{
            width: '74px',
            height: '74px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--color-blood-red) 0%, var(--color-wine-red) 100%)',
            color: 'var(--color-white)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px auto',
            boxShadow: '0 8px 24px rgba(193, 39, 45, 0.35)'
          }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </div>

          <div className="section-badge" style={{ marginBottom: '12px', backgroundColor: 'rgba(193, 39, 45, 0.1)', color: 'var(--color-blood-red)', borderColor: 'rgba(193, 39, 45, 0.25)' }}>
            REGISTRO VOLUNTARIO EN VENTANA APARTE
          </div>

          <h2 style={{ fontSize: '2.4rem', color: 'var(--color-wine-red)', fontWeight: 800, marginBottom: '14px' }}>
            ÚNETE AL REGISTRO DE DONANTES DE AELORIA
          </h2>

          <p style={{
            fontSize: '1.15rem',
            color: 'var(--color-text-muted)',
            lineHeight: 1.6,
            maxWidth: '600px',
            margin: '0 auto 32px auto'
          }}>
            Haz clic en el botón de abajo para abrir el <strong>globo emergente de registro</strong>. Podrás ingresar tus datos de forma rápida, seleccionar tu hospital preferido en Iquitos y obtener tu <strong>Carnet Digital de Donante</strong>.
          </p>

          {/* Botón que despliega el Globo / Ventana de Registro */}
          <button
            type="button"
            onClick={onOpenDonorModal}
            className="btn-primary donor-form-btn"
            style={{
              padding: '18px 46px',
              fontSize: '1.15rem',
              borderRadius: '9999px',
              boxShadow: '0 10px 30px rgba(193, 39, 45, 0.45)',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            <span style={{ fontSize: '1.3rem' }}>📋</span>
            Abrir Globo de Registro de Donante
          </button>

          <div style={{ marginTop: '24px', fontSize: '0.86rem', color: 'var(--color-text-muted)' }}>
            🔒 Tus datos están protegidos bajo estricta confidencialidad médica por el equipo AELORIA.
          </div>

        </div>

      </div>
    </section>
  )
}
