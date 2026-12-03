import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutUs from './components/AboutUs'
import Problematic from './components/Problematic'
import SolucionYSolidaridad from './components/SolucionYSolidaridad'
import MotivationCards from './components/MotivationCards'
import MythsVsFacts from './components/MythsVsFacts'
import BloodSimulator from './components/BloodSimulator'
import Requirements from './components/Requirements'
import DonationProcess from './components/DonationProcess'
import LifeCalculator from './components/LifeCalculator'
import DonorForm from './components/DonorForm'
import QuotesBanner from './components/QuotesBanner'
import Footer from './components/Footer'
import DonorModal from './components/DonorModal'
import FloatingDonorButton from './components/FloatingDonorButton'

export default function App() {
  const [isDonorModalOpen, setIsDonorModalOpen] = useState(false)

  const handleOpenDonorModal = () => {
    setIsDonorModalOpen(true)
  }

  const handleCloseDonorModal = () => {
    setIsDonorModalOpen(false)
  }

  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', overflowX: 'clip', width: '100%' }}>
      {/* 1. Menú fijo arriba con Buscador de 3 Puntos */}
      <Navbar onOpenDonorModal={handleOpenDonorModal} />

      <main style={{ flexGrow: 1 }}>
        {/* 2. Hero principal: Blood project: Aeloria */}
        <Hero />

        {/* 3. Sobre nosotros (Equipo AELORIA) */}
        <AboutUs />

        {/* 4. SECCIÓN PROBLEMÁTICA: La sangre no se fabrica (9,600 - 10,000 unidades y epidemiología) */}
        <Problematic />

        {/* 5. SECCIÓN DEDICADA: SOLUCIÓN Y SOLIDARIDAD (La importancia de donar y fraccionamiento) */}
        <SolucionYSolidaridad />

        {/* 6. CALCULADORA DE VIDAS SALVADAS (Ubicada inmediatamente debajo de Solución y Solidaridad) */}
        <LifeCalculator />

        {/* 7. Motivación para donar: 4 tarjetas animadas */}
        <MotivationCards />

        {/* 8. Requisitos para donar (checklist interactivo) */}
        <Requirements />

        {/* 9. Proceso de donación en 4 pasos */}
        <DonationProcess />

        {/* 10. Mitos y verdades interactivo en 3D */}
        <MythsVsFacts />

        {/* 11. Simulador clínico interactivo de tipificación y transfusión */}
        <BloodSimulator />

        {/* 12. Sección final con el botón inferior de registro */}
        <DonorForm onOpenDonorModal={handleOpenDonorModal} />

        {/* 12. Frases motivadoras inspiracionales */}
        <QuotesBanner />
      </main>

      {/* 13. Footer */}
      <Footer />

      {/* Botón flotante dinámico que sigue la secuencia exacta de subir y bajar con el scroll */}
      <FloatingDonorButton onOpenDonorModal={handleOpenDonorModal} />

      {/* Globo Aparte / Ventana Emergente para el Registro de Donante */}
      <DonorModal isOpen={isDonorModalOpen} onClose={handleCloseDonorModal} />
    </div>
  )
}
