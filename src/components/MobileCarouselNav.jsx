import React, { useState, useEffect } from 'react'

export default function MobileCarouselNav({ trackRef, itemCount, darkBg = true }) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const el = trackRef.current
    if (!el) return

    const handleScroll = () => {
      const children = Array.from(el.children)
      if (!children.length) return
      const containerCenter = el.scrollLeft + el.clientWidth / 2
      let closestIdx = 0
      let minDist = Infinity
      children.forEach((child, idx) => {
        const childCenter = child.offsetLeft + child.offsetWidth / 2
        const dist = Math.abs(containerCenter - childCenter)
        if (dist < minDist) {
          minDist = dist
          closestIdx = idx
        }
      })
      setActiveIndex(closestIdx)
    }

    el.addEventListener('scroll', handleScroll, { passive: true })
    return () => el.removeEventListener('scroll', handleScroll)
  }, [trackRef, itemCount])

  const scrollToIndex = (index) => {
    const el = trackRef.current
    if (!el) return
    const clamped = Math.max(0, Math.min(itemCount - 1, index))
    const child = el.children[clamped]
    if (!child) return
    const targetLeft = child.offsetLeft - (el.clientWidth - child.offsetWidth) / 2
    el.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' })
    setActiveIndex(clamped)
  }

  const textColor = darkBg ? '#F5EEDD' : '#5C0A1A'
  const btnBg = darkBg ? 'rgba(255, 255, 255, 0.14)' : 'rgba(92, 10, 26, 0.1)'
  const btnBorder = darkBg ? 'rgba(255, 255, 255, 0.3)' : 'rgba(92, 10, 26, 0.25)'
  const dotActive = darkBg ? '#FFFFFF' : '#C1272D'
  const dotInactive = darkBg ? 'rgba(255, 255, 255, 0.35)' : 'rgba(92, 10, 26, 0.25)'

  return (
    <div
      className="mobile-carousel-nav"
      style={{
        display: 'none',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        marginTop: '14px',
      }}
    >
      <button
        type="button"
        onClick={() => scrollToIndex(activeIndex - 1)}
        disabled={activeIndex === 0}
        aria-label="Tarjeta anterior"
        style={{
          width: '34px',
          height: '34px',
          borderRadius: '50%',
          backgroundColor: btnBg,
          border: `1px solid ${btnBorder}`,
          color: textColor,
          fontSize: '1.1rem',
          fontWeight: 800,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: activeIndex === 0 ? 0.4 : 1,
        }}
      >
        ‹
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        {Array.from({ length: itemCount }).map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => scrollToIndex(idx)}
            aria-label={`Ir a tarjeta ${idx + 1}`}
            style={{
              width: idx === activeIndex ? '20px' : '8px',
              height: '8px',
              padding: 0,
              borderRadius: '9999px',
              backgroundColor: idx === activeIndex ? dotActive : dotInactive,
              transition: 'all 0.25s ease',
            }}
          />
        ))}
      </div>

      <span style={{ fontSize: '0.76rem', fontWeight: 700, color: textColor, minWidth: '34px', textAlign: 'center' }}>
        {activeIndex + 1}/{itemCount}
      </span>

      <button
        type="button"
        onClick={() => scrollToIndex(activeIndex + 1)}
        disabled={activeIndex >= itemCount - 1}
        aria-label="Siguiente tarjeta"
        style={{
          width: '34px',
          height: '34px',
          borderRadius: '50%',
          backgroundColor: btnBg,
          border: `1px solid ${btnBorder}`,
          color: textColor,
          fontSize: '1.1rem',
          fontWeight: 800,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: activeIndex >= itemCount - 1 ? 0.4 : 1,
        }}
      >
        ›
      </button>
    </div>
  )
}
