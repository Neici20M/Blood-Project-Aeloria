import React, { useState } from 'react'
import { BLOOD_COMPONENTS } from '../data/bloodData'

export default function Importance() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <section id="importancia" className="section-white">
      <div className="container">
        
        {/* Cabecera del wireframe: 4. IMPORTANCIA DE DONAR */}
        <div className="section-header">
          <div className="section-badge">BIOLOGÍA Y SOLIDARIDAD</div>
          <h2 className="section-title">IMPORTANCIA DE DONAR</h2>
          <p className="section-subtitle">
            ¿Qué es realmente la sangre y por qué una sola donación de 450 ml tiene el poder extraordinario de salvar hasta 3 vidas?
          </p>
        </div>

        {/* Las 3 Tarjetas Principales del Wireframe: Salva vidas, Beneficios, Solidaridad */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '28px',
          marginBottom: '64px'
        }}>

          {/* Tarjeta 1: Salva vidas (según wireframe) */}
          <div className="card-white" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{
              height: '140px',
              backgroundColor: 'var(--color-beige)',
              borderRadius: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '22px',
              border: '1px solid var(--color-border)',
              color: 'var(--color-blood-red)'
            }}>
              <svg width="54" height="54" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </div>
            <h3 style={{ fontSize: '1.35rem', color: 'var(--color-wine-red)', marginBottom: '10px' }}>
              Salva vidas
            </h3>
            <p style={{ fontSize: '0.96rem', color: 'var(--color-text)', lineHeight: 1.6, flexGrow: 1 }}>
              Texto breve sobre pacientes que necesitan sangre cada día: madres con complicaciones de parto, personas accidentadas y niños que luchan contra el cáncer.
            </p>
            <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid var(--color-border)', fontSize: '0.85rem', color: 'var(--color-blood-red)', fontWeight: 700 }}>
              ⚡ 1 donación = 3 receptores
            </div>
          </div>

          {/* Tarjeta 2: Beneficios (según wireframe) */}
          <div className="card-white" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{
              height: '140px',
              backgroundColor: 'var(--color-beige)',
              borderRadius: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '22px',
              border: '1px solid var(--color-border)',
              color: 'var(--color-wine-red)'
            }}>
              <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
              </svg>
            </div>
            <h3 style={{ fontSize: '1.35rem', color: 'var(--color-wine-red)', marginBottom: '10px' }}>
              Beneficios
            </h3>
            <p style={{ fontSize: '0.96rem', color: 'var(--color-text)', lineHeight: 1.6, flexGrow: 1 }}>
              Texto breve sobre los beneficios para el donante: estimula la regeneración de células nuevas, equilibra los niveles de hierro y obtienes un chequeo médico básico gratuito.
            </p>
            <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid var(--color-border)', fontSize: '0.85rem', color: 'var(--color-wine-red)', fontWeight: 700 }}>
              🩺 Chequeo preventivo incluido
            </div>
          </div>

          {/* Tarjeta 3: Solidaridad (según wireframe) */}
          <div className="card-white" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{
              height: '140px',
              backgroundColor: 'var(--color-beige)',
              borderRadius: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '22px',
              border: '1px solid var(--color-border)',
              color: 'var(--color-blood-red)'
            }}>
              <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                <line x1="9" y1="9" x2="9.01" y2="9"/>
                <line x1="15" y1="9" x2="15.01" y2="9"/>
              </svg>
            </div>
            <h3 style={{ fontSize: '1.35rem', color: 'var(--color-wine-red)', marginBottom: '10px' }}>
              Solidaridad
            </h3>
            <p style={{ fontSize: '0.96rem', color: 'var(--color-text)', lineHeight: 1.6, flexGrow: 1 }}>
              Texto breve sobre el impacto en la comunidad: crea un lazo invisible pero inquebrantable de empatía humana que fortalece el sistema de salud en Iquitos.
            </p>
            <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid var(--color-border)', fontSize: '0.85rem', color: 'var(--color-blood-red)', fontWeight: 700 }}>
              🤝 Compromiso voluntario y altruista
            </div>
          </div>

        </div>

        {/* Sección Científica: ¿Qué contiene la sangre y cómo se fraccionan los 450 ml? */}
        <div style={{
          backgroundColor: 'var(--color-beige-light)',
          borderRadius: '24px',
          padding: '40px',
          border: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 32px auto' }}>
            <span style={{ color: 'var(--color-wine-red)', fontWeight: 800, fontSize: '0.88rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Ciencia Transfusional
            </span>
            <h3 style={{ fontSize: '1.85rem', color: 'var(--color-wine-red)', marginTop: '8px' }}>
              Los 4 Componentes Vitales de tu Sangre
            </h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.98rem' }}>
              La sangre no es un simple líquido rojo; es un tejido vivo complejo. Al centrifugar los 450 ml donados, se separan en componentes terapéuticos específicos.
            </p>
          </div>

          {/* Grid de los 4 componentes */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '20px'
          }}>
            {BLOOD_COMPONENTS.map((comp, idx) => (
              <div 
                key={idx}
                style={{
                  backgroundColor: 'var(--color-white)',
                  borderRadius: '16px',
                  padding: '24px',
                  border: '1px solid var(--color-border)',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <span style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: 'var(--color-blood-red)',
                    backgroundColor: 'rgba(193, 39, 45, 0.1)',
                    padding: '3px 10px',
                    borderRadius: '8px'
                  }}>
                    {comp.fraction}
                  </span>
                </div>
                <h4 style={{ color: 'var(--color-wine-red)', fontSize: '1.15rem', marginBottom: '8px' }}>
                  {comp.name}
                </h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--color-text)', lineHeight: 1.5, marginBottom: '12px' }}>
                  {comp.role}
                </p>
                <div style={{
                  fontSize: '0.82rem',
                  backgroundColor: 'var(--color-beige-light)',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  color: 'var(--color-wine-red)',
                  fontWeight: 600
                }}>
                  🎯 Destino: {comp.target}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
