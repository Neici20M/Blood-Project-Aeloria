import React, { useState } from 'react'
import { ALL_BLOOD_TYPES, CLINICAL_CASES, RBC_COMPATIBILITY } from '../data/bloodData'

const AGGLUTINATION_CLUMPS = [
  { cx: 24, cy: 26, r: 6 },
  { cx: 46, cy: 20, r: 5 },
  { cx: 56, cy: 40, r: 6.5 },
  { cx: 34, cy: 48, r: 5.5 },
  { cx: 20, cy: 52, r: 4.5 },
  { cx: 48, cy: 56, r: 4.8 },
  { cx: 38, cy: 33, r: 4.5 },
]

function explainMismatch(bagType, recipientType) {
  const bagIsPos = bagType.endsWith('+')
  const recIsPos = recipientType.endsWith('+')
  const bagABO = bagType.slice(0, -1)
  const recABO = recipientType.slice(0, -1)

  const reasons = []
  if ((bagABO === 'A' || bagABO === 'AB') && recABO !== 'A' && recABO !== 'AB') {
    reasons.push('antígeno A (el receptor posee anticuerpos Anti-A)')
  }
  if ((bagABO === 'B' || bagABO === 'AB') && recABO !== 'B' && recABO !== 'AB') {
    reasons.push('antígeno B (el receptor posee anticuerpos Anti-B)')
  }
  if (bagIsPos && !recIsPos) {
    reasons.push('antígeno RhD (riesgo de aloinmunización/hemólisis en receptor Rh negativo)')
  }
  return reasons.join(' y ') || 'antígeno incompatible'
}

function AgglutinationWell({ label, serumTag, isPositive }) {
  return (
    <div
      className="sim-well-card"
      style={{
        backgroundColor: '#FDFBF7',
        borderRadius: '18px',
        padding: '18px 14px',
        border: isPositive ? '2px solid rgba(193, 39, 45, 0.35)' : '1.5px solid rgba(0, 0, 0, 0.1)',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '10px',
      }}
    >
      <span
        className="sim-well-tag"
        style={{
          fontSize: '0.72rem',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          color: '#5C0A1A',
          backgroundColor: 'rgba(92, 10, 26, 0.08)',
          padding: '4px 10px',
          borderRadius: '9999px',
          whiteSpace: 'nowrap',
        }}
      >
        {serumTag}
      </span>

      <svg
        width="76"
        height="76"
        viewBox="0 0 76 76"
        aria-label={`${label}: ${isPositive ? 'Aglutinación positiva' : 'Sin aglutinación'}`}
      >
        <circle cx="38" cy="38" r="35" fill="#FFF8F6" stroke="#CBD5E1" strokeWidth="2.5" />
        {isPositive ? (
          <g>
            <circle cx="38" cy="38" r="30" fill="rgba(193, 39, 45, 0.12)" />
            {AGGLUTINATION_CLUMPS.map((dot, idx) => (
              <circle
                key={idx}
                cx={dot.cx}
                cy={dot.cy}
                r={dot.r}
                fill={idx % 2 === 0 ? '#A6111B' : '#C1272D'}
              />
            ))}
          </g>
        ) : (
          <circle cx="38" cy="38" r="29" fill="#D9383E" opacity="0.88" />
        )}
      </svg>

      <div>
        <div style={{ fontSize: '0.96rem', fontWeight: 800, color: '#111111' }}>{label}</div>
        <div
          style={{
            marginTop: '4px',
            fontSize: '0.82rem',
            fontWeight: 800,
            color: isPositive ? '#C1272D' : '#15803D',
          }}
        >
          {isPositive ? 'Aglutinación visible (+)' : 'Sin aglutinación (−)'}
        </div>
      </div>
    </div>
  )
}

export default function BloodSimulator() {
  const [caseIndex, setCaseIndex] = useState(0)
  const [selectedGroup, setSelectedGroup] = useState('')
  const [selectedBags, setSelectedBags] = useState({})
  const [evaluation, setEvaluation] = useState(null)
  const [stabilizedIds, setStabilizedIds] = useState([])
  const [showRules, setShowRules] = useState(() => (typeof window !== 'undefined' ? window.innerWidth > 768 : true))

  const currentCase = CLINICAL_CASES[caseIndex]
  const totalSelectedBags = Object.values(selectedBags).reduce((sum, qty) => sum + qty, 0)

  const resetCaseState = (nextIndex = caseIndex) => {
    setCaseIndex(nextIndex)
    setSelectedGroup('')
    setSelectedBags({})
    setEvaluation(null)
  }

  const handleAdjustBag = (type, maxAvailable, delta) => {
    setEvaluation(null)
    setSelectedBags((prev) => {
      const currentQty = prev[type] || 0
      const prevTotal = Object.values(prev).reduce((sum, qty) => sum + qty, 0)
      const nextQty = currentQty + delta
      if (nextQty < 0 || nextQty > maxAvailable) return prev
      if (delta > 0 && prevTotal >= currentCase.unitsNeeded) return prev
      const updated = { ...prev }
      if (nextQty === 0) {
        delete updated[type]
      } else {
        updated[type] = nextQty
      }
      return updated
    })
  }

  const handleEvaluate = () => {
    if (!selectedGroup) {
      setEvaluation({
        status: 'warning',
        title: 'Falta identificar el grupo sanguíneo',
        message: 'Primero observa los 3 sueros (Anti-A, Anti-B y Anti-D) y selecciona el grupo sanguíneo del paciente.',
      })
      return
    }

    if (totalSelectedBags !== currentCase.unitsNeeded) {
      setEvaluation({
        status: 'warning',
        title: `Selecciona exactamente ${currentCase.unitsNeeded} unidades`,
        message: `Has seleccionado ${totalSelectedBags} de ${currentCase.unitsNeeded} bolsas requeridas para estabilizar la hemorragia.`,
      })
      return
    }

    const diagnosisCorrect = selectedGroup === currentCase.correctType
    const compatibleList = RBC_COMPATIBILITY[currentCase.correctType].compatible
    const chosenTypes = Object.entries(selectedBags).flatMap(([type, qty]) => Array(qty).fill(type))
    const incompatibleBags = [...new Set(chosenTypes.filter((t) => !compatibleList.includes(t)))]

    if (!diagnosisCorrect || incompatibleBags.length > 0) {
      const issues = []
      if (!diagnosisCorrect) {
        const { antiA, antiB, antiD } = currentCase.tests
        issues.push(
          `Diagnóstico incorrecto (marcaste ${selectedGroup}). Según la placa: Anti-A ${antiA ? '(+)' : '(−)'}, Anti-B ${antiB ? '(+)' : '(−)'}, Anti-D ${antiD ? '(+)' : '(−)'} → el paciente es ${currentCase.correctType}.`
        )
      }
      if (incompatibleBags.length > 0) {
        const detail = incompatibleBags
          .map((bag) => `• Bolsa ${bag}: porta ${explainMismatch(bag, currentCase.correctType)}.`)
          .join(' ')
        issues.push(`¡Alerta de reacción hemolítica! Bolsas incompatibles para receptor ${currentCase.correctType}: ${detail}`)
      }
      setEvaluation({
        status: 'error',
        title: '⚠️ Complicación clínica detectada',
        message: issues.join(' '),
      })
      return
    }

    // Compatible y diagnóstico correcto; verificamos si optimizó usando isogrupo antes de agotar O-
    const isOptimalMatch = Object.keys(currentCase.optimalSelection).every(
      (k) => (selectedBags[k] || 0) === currentCase.optimalSelection[k]
    )
    const extraTip = isOptimalMatch
      ? ''
      : ' Nota de banco de sangre: la transfusión fue 100% segura y compatible sin hemólisis; como buena práctica, prioriza siempre primero las unidades de su grupo idéntico antes de usar reservas O-.'

    if (!stabilizedIds.includes(currentCase.id)) {
      setStabilizedIds((prev) => [...prev, currentCase.id])
    }

    setEvaluation({
      status: 'success',
      title: '✅ ¡Paciente estabilizado con éxito!',
      message: `${currentCase.successNote}${extraTip}`,
    })
  }

  const hasNextCase = caseIndex < CLINICAL_CASES.length - 1

  return (
    <section id="simulador" className="section-white sim-section" style={{ position: 'relative' }}>
      <div className="container">
        {/* Cabecera */}
        <div className="section-header" style={{ marginBottom: '42px' }}>
          <div className="section-badge">🧪 SIMULADOR CLÍNICO INTERACTIVO</div>
          <h2 className="section-title">SALA DE URGENCIAS: TIPIFICACIÓN Y TRANSFUSIÓN</h2>
          <p className="section-subtitle">
            Determina el grupo sanguíneo mediante pruebas de aglutinación y selecciona las bolsas de concentrado de hematíes compatibles para salvar al paciente sin provocar hemólisis.
          </p>
        </div>

        {/* Barra de casos clínicos y progreso */}
        <div
          className="sim-topbar"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px',
            marginBottom: '22px',
          }}
        >
          <div className="sim-case-tabs" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {CLINICAL_CASES.map((item, idx) => {
              const isActive = idx === caseIndex
              const isDone = stabilizedIds.includes(item.id)
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => resetCaseState(idx)}
                  className="sim-case-tab"
                  style={{
                    padding: '9px 16px',
                    borderRadius: '9999px',
                    fontSize: '0.86rem',
                    fontWeight: 800,
                    backgroundColor: isActive ? '#FFFFFF' : 'rgba(255, 255, 255, 0.12)',
                    color: isActive ? '#5C0A1A' : '#FFFFFF',
                    border: isActive ? '2px solid #FFFFFF' : '1px solid rgba(255, 255, 255, 0.3)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span>{isDone ? '✅' : '🚨'}</span>
                  <span>Caso {item.id}</span>
                </button>
              )
            })}
          </div>

          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.14)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              borderRadius: '9999px',
              padding: '7px 16px',
              fontSize: '0.86rem',
              fontWeight: 800,
              color: 'var(--color-beige)',
            }}
          >
            🩺 Estabilizados: <strong style={{ color: '#FFFFFF' }}>{stabilizedIds.length} / {CLINICAL_CASES.length}</strong>
          </div>
        </div>

        {/* Contenedor principal del simulador (Tarjeta blanca de alto contraste) */}
        <div
          className="sim-main-card"
          style={{
            backgroundColor: '#FFFFFF',
            color: '#111111',
            borderRadius: '28px',
            padding: '36px 32px',
            border: '1px solid rgba(0, 0, 0, 0.08)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.45)',
          }}
        >
          {/* Reglas rápidas de laboratorio */}
          <div
            style={{
              backgroundColor: '#FDFBF7',
              borderRadius: '16px',
              padding: '14px 18px',
              border: '1.5px solid rgba(193, 39, 45, 0.2)',
              marginBottom: '26px',
            }}
          >
            <button
              type="button"
              onClick={() => setShowRules((prev) => !prev)}
              style={{
                width: '100%',
                background: 'none',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                color: '#5C0A1A',
                fontWeight: 800,
                fontSize: '0.95rem',
                textAlign: 'left',
              }}
            >
              <span>🔬 Reglas rápidas de laboratorio</span>
              <span>{showRules ? '▲ Ocultar' : '▼ Ver reglas'}</span>
            </button>

            {showRules && (
              <div style={{ marginTop: '10px', fontSize: '0.9rem', color: '#222222', lineHeight: 1.55 }}>
                <div style={{ marginBottom: '4px' }}>
                  • <strong>Aglutinación positiva (+):</strong> Indica que el antígeno correspondiente está presente en la membrana de los glóbulos rojos del paciente.
                </div>
                <div>
                  • <strong>Regla de transfusión de hematíes:</strong> El receptor no debe recibir antígenos (A, B o RhD) contra los cuales posea anticuerpos plasmáticos o pueda sensibilizarse.
                </div>
              </div>
            )}
          </div>

          {/* Ficha clínica del paciente actual */}
          <div
            className="sim-patient-banner"
            style={{
              background: 'linear-gradient(135deg, #5C0A1A 0%, #3B040D 100%)',
              color: '#FFFFFF',
              borderRadius: '20px',
              padding: '24px',
              marginBottom: '28px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
            }}
          >
            <div style={{ flex: '1 1 300px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
                <span
                  style={{
                    backgroundColor: '#C1272D',
                    color: '#FFFFFF',
                    fontSize: '0.76rem',
                    fontWeight: 800,
                    padding: '4px 12px',
                    borderRadius: '9999px',
                    textTransform: 'uppercase',
                  }}
                >
                  {currentCase.level}
                </span>
                <span
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.16)',
                    color: '#F5EEDD',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    padding: '4px 12px',
                    borderRadius: '9999px',
                  }}
                >
                  {currentCase.urgency}
                </span>
              </div>
              <h3 style={{ fontSize: '1.45rem', color: '#FFFFFF', fontWeight: 900, marginBottom: '6px' }}>
                🚨 {currentCase.title}
              </h3>
              <p style={{ color: '#F5EEDD', fontSize: '0.96rem', margin: 0, lineHeight: 1.5 }}>
                {currentCase.patient}
              </p>
            </div>

            <div
              className="sim-units-badge"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.14)',
                border: '1.5px solid rgba(255, 255, 255, 0.35)',
                borderRadius: '16px',
                padding: '14px 20px',
                textAlign: 'center',
                minWidth: '160px',
              }}
            >
              <div style={{ fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#F5EEDD', fontWeight: 700 }}>
                Requerimiento inmediato
              </div>
              <div style={{ fontSize: '1.55rem', fontWeight: 900, color: '#FFFFFF', marginTop: '2px' }}>
                {currentCase.unitsNeeded} unidades
              </div>
              <div style={{ fontSize: '0.78rem', color: '#F5EEDD' }}>Concentrado de hematíes</div>
            </div>
          </div>

          {/* Grid principal de 2 pasos: 1) Tipificación + 2) Inventario */}
          <div
            className="responsive-grid-2 sim-workspace-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '28px',
              alignItems: 'start',
            }}
          >
            {/* PASO 1: PRUEBA EN PLACA Y DIAGNÓSTICO */}
            <div
              className="sim-step-box"
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '20px',
                padding: '22px',
                border: '1.5px solid rgba(0, 0, 0, 0.08)',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.05)',
                minWidth: 0,
              }}
            >
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#C1272D', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Paso 1 • Laboratorio de Tipificación
              </div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#111111', margin: '4px 0 14px 0' }}>
                Resultados en tubo / placa
              </h4>

              <div
                className="sim-wells-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '12px',
                  marginBottom: '20px',
                }}
              >
                <AgglutinationWell label="Suero Anti-A" serumTag="Antígeno A" isPositive={currentCase.tests.antiA} />
                <AgglutinationWell label="Suero Anti-B" serumTag="Antígeno B" isPositive={currentCase.tests.antiB} />
                <AgglutinationWell label="Suero Anti-D" serumTag="Factor Rh" isPositive={currentCase.tests.antiD} />
              </div>

              <div style={{ fontSize: '0.94rem', fontWeight: 800, color: '#111111', marginBottom: '10px' }}>
                1. ¿Cuál es el grupo sanguíneo y factor Rh del paciente?
              </div>

              <div
                className="sim-blood-type-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '8px',
                }}
              >
                {ALL_BLOOD_TYPES.map((type) => {
                  const isPicked = selectedGroup === type
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => {
                        setSelectedGroup(type)
                        setEvaluation(null)
                      }}
                      style={{
                        padding: '11px 8px',
                        borderRadius: '12px',
                        fontSize: '1rem',
                        fontWeight: 900,
                        backgroundColor: isPicked ? '#C1272D' : '#F8FAFC',
                        color: isPicked ? '#FFFFFF' : '#111111',
                        border: isPicked ? '2px solid #5C0A1A' : '1.5px solid #D1D5DB',
                        boxShadow: isPicked ? '0 4px 12px rgba(193, 39, 45, 0.3)' : 'none',
                      }}
                    >
                      {type}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* PASO 2: BANCO DE SANGRE E INVENTARIO */}
            <div
              className="sim-step-box"
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '20px',
                padding: '22px',
                border: '1.5px solid rgba(0, 0, 0, 0.08)',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.05)',
                minWidth: 0,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#C1272D', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Paso 2 • Inventario del Banco de Sangre
                  </div>
                  <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#111111', margin: '4px 0 6px 0' }}>
                    Elige {currentCase.unitsNeeded} bolsas compatibles
                  </h4>
                </div>
                <span
                  style={{
                    backgroundColor: totalSelectedBags === currentCase.unitsNeeded ? '#DCFCE7' : '#FFF5F5',
                    color: totalSelectedBags === currentCase.unitsNeeded ? '#166534' : '#C1272D',
                    border: `1px solid ${totalSelectedBags === currentCase.unitsNeeded ? '#86EFAC' : 'rgba(193, 39, 45, 0.3)'}`,
                    fontSize: '0.84rem',
                    fontWeight: 800,
                    padding: '5px 12px',
                    borderRadius: '9999px',
                  }}
                >
                  Seleccionadas: {totalSelectedBags} / {currentCase.unitsNeeded}
                </span>
              </div>

              <p style={{ fontSize: '0.86rem', color: '#444444', margin: '0 0 14px 0', lineHeight: 1.45 }}>
                💡 {currentCase.idealHint}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {currentCase.inventory.map((item) => {
                  const chosen = selectedBags[item.type] || 0
                  const remaining = item.count - chosen
                  return (
                    <div
                      key={item.type}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px',
                        padding: '12px 14px',
                        borderRadius: '14px',
                        backgroundColor: chosen > 0 ? '#FFF5F5' : '#FDFBF7',
                        border: chosen > 0 ? '2px solid #C1272D' : '1.5px solid #E5E7EB',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span
                          style={{
                            width: '44px',
                            height: '44px',
                            borderRadius: '12px',
                            background: 'linear-gradient(135deg, #C1272D 0%, #5C0A1A 100%)',
                            color: '#FFFFFF',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 900,
                            fontSize: '1rem',
                            flexShrink: 0,
                          }}
                        >
                          {item.type}
                        </span>
                        <div>
                          <div style={{ fontSize: '0.96rem', fontWeight: 800, color: '#111111' }}>
                            Bolsa {item.type}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: '#555555', fontWeight: 600 }}>
                            Stock disponible: {remaining} {remaining === 1 ? 'bolsa' : 'bolsas'}
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <button
                          type="button"
                          onClick={() => handleAdjustBag(item.type, item.count, -1)}
                          disabled={chosen === 0}
                          aria-label={`Quitar bolsa ${item.type}`}
                          style={{
                            width: '34px',
                            height: '34px',
                            borderRadius: '10px',
                            backgroundColor: chosen > 0 ? '#FFFFFF' : '#F3F4F6',
                            border: '1.5px solid #D1D5DB',
                            color: '#111111',
                            fontWeight: 900,
                            fontSize: '1.1rem',
                            opacity: chosen === 0 ? 0.45 : 1,
                          }}
                        >
                          −
                        </button>
                        <span style={{ minWidth: '22px', textAlign: 'center', fontWeight: 900, fontSize: '1rem', color: '#111111' }}>
                          {chosen}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleAdjustBag(item.type, item.count, 1)}
                          disabled={remaining === 0 || totalSelectedBags >= currentCase.unitsNeeded}
                          aria-label={`Agregar bolsa ${item.type}`}
                          style={{
                            width: '34px',
                            height: '34px',
                            borderRadius: '10px',
                            backgroundColor: remaining > 0 && totalSelectedBags < currentCase.unitsNeeded ? '#C1272D' : '#F3F4F6',
                            border: 'none',
                            color: remaining > 0 && totalSelectedBags < currentCase.unitsNeeded ? '#FFFFFF' : '#9CA3AF',
                            fontWeight: 900,
                            fontSize: '1.1rem',
                          }}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Botones de acción */}
          <div
            className="sim-actions-row"
            style={{
              marginTop: '26px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              justifyContent: 'center',
            }}
          >
            <button type="button" onClick={handleEvaluate} className="btn-primary">
              🩸 Transfundir y Evaluar Paciente
            </button>
            <button
              type="button"
              onClick={() => resetCaseState(caseIndex)}
              style={{
                padding: '13px 26px',
                borderRadius: '9999px',
                backgroundColor: '#F3F4F6',
                color: '#111111',
                fontWeight: 700,
                fontSize: '0.96rem',
                border: '1.5px solid #D1D5DB',
              }}
            >
              ↺ Reiniciar caso
            </button>
          </div>

          {/* Resultado de la evaluación */}
          {evaluation && (
            <div
              style={{
                marginTop: '24px',
                borderRadius: '20px',
                padding: '22px 24px',
                backgroundColor:
                  evaluation.status === 'success'
                    ? '#F0FDF4'
                    : evaluation.status === 'error'
                      ? '#FEF2F2'
                      : '#FFFBEB',
                border:
                  evaluation.status === 'success'
                    ? '2px solid #22C55E'
                    : evaluation.status === 'error'
                      ? '2px solid #EF4444'
                      : '2px solid #F59E0B',
              }}
            >
              <h4
                style={{
                  fontSize: '1.2rem',
                  fontWeight: 900,
                  color:
                    evaluation.status === 'success'
                      ? '#166534'
                      : evaluation.status === 'error'
                        ? '#991B1B'
                        : '#92400E',
                  marginBottom: '8px',
                }}
              >
                {evaluation.title}
              </h4>
              <p style={{ fontSize: '0.96rem', color: '#111111', lineHeight: 1.6, margin: 0, fontWeight: 600 }}>
                {evaluation.message}
              </p>

              {evaluation.status === 'success' && (
                <div style={{ marginTop: '16px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  {hasNextCase ? (
                    <button
                      type="button"
                      onClick={() => resetCaseState(caseIndex + 1)}
                      className="btn-primary"
                    >
                      Pasar al Caso {caseIndex + 2} ➔
                    </button>
                  ) : (
                    <div
                      style={{
                        backgroundColor: '#DCFCE7',
                        color: '#166534',
                        padding: '10px 18px',
                        borderRadius: '9999px',
                        fontWeight: 800,
                        fontSize: '0.92rem',
                      }}
                    >
                      🏆 ¡Completaste todos los casos clínicos de urgencia!
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Nota informativa */}
          <div style={{ marginTop: '22px', textAlign: 'center', fontSize: '0.8rem', color: '#555555' }}>
            ℹ️ Este simulador interactivo tiene fines educativos e informativos. No sustituye pruebas cruzadas ni criterios médicos profesionales en banco de sangre.
          </div>
        </div>
      </div>
    </section>
  )
}
