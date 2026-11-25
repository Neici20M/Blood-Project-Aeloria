import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutUs from './components/AboutUs'
import ProblematicAndImportance from './components/ProblematicAndImportance'
import MotivationCards from './components/MotivationCards'
import MythsVsFacts from './components/MythsVsFacts'
import Requirements from './components/Requirements'
import DonationProcess from './components/DonationProcess'
import LifeCalculator from './components/LifeCalculator'
import IquitosMap from './components/IquitosMap'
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
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* 1. Menú fijo arriba */}
      <Navbar onOpenDonorModal={handleOpenDonorModal} />

      <main style={{ flexGrow: 1 }}>
        {/* 2. Título grande: Blood project: Aeloria / DONAR SANGRE ES SALVAR VIDAS */}
        <Hero onOpenDonorModal={handleOpenDonorModal} />

        {/* 3. Sobre nosotros (AELORIA) */}
        <AboutUs />

        {/* 4 y 5. SECCIÓN UNIFICADA: La Problemática y la Importancia de Donar */}
        <ProblematicAndImportance onOpenDonorModal={handleOpenDonorModal} />

        {/* 6. Motivación para donar: 4 tarjetas animadas */}
        <MotivationCards />

        {/* 7. Mitos y verdades interactivo */}
        <MythsVsFacts />

        {/* 8. Requisitos para donar (checklist interactivo del wireframe) */}
        <Requirements />

        {/* 9. Proceso de donación en 4 pasos del wireframe */}
        <DonationProcess />

        {/* 10. Calculadora de vidas salvadas */}
        <LifeCalculator />

        {/* 11. Mapa y sedes de donación en Iquitos */}
        <IquitosMap />

        {/* 12. Sección de Registro que abre el globo aparte */}
        <DonorForm onOpenDonorModal={handleOpenDonorModal} />

        {/* 13. Frases motivadoras inspiracionales */}
        <QuotesBanner />
      </main>

      {/* 14. Footer (Jayla Lozano y Neici Muñoz / Grupo AELORIA) */}
      <Footer />

      {/* Botón flotante "Quiero ser donante" que sigue el curso de la pantalla al bajar */}
      <FloatingDonorButton onOpenDonorModal={handleOpenDonorModal} />

      {/* Globo Aparte / Ventana Modal Emergente para el Registro de Donante */}
      <DonorModal isOpen={isDonorModalOpen} onClose={handleCloseDonorModal} />
    </div>
  )
}
