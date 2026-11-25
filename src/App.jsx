import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutUs from './components/AboutUs'
import Problematic from './components/Problematic'
import Importance from './components/Importance'
import MotivationCards from './components/MotivationCards'
import MythsVsFacts from './components/MythsVsFacts'
import Requirements from './components/Requirements'
import DonationProcess from './components/DonationProcess'
import LifeCalculator from './components/LifeCalculator'
import IquitosMap from './components/IquitosMap'
import DonorForm from './components/DonorForm'
import QuotesBanner from './components/QuotesBanner'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* 1. Menú fijo arriba */}
      <Navbar />

      <main style={{ flexGrow: 1 }}>
        {/* 2. Título grande: Blood project: Aeloria / DONAR SANGRE ES SALVAR VIDAS */}
        <Hero />

        {/* 3. Sobre nosotros (AELORIA) */}
        <AboutUs />

        {/* 4. La problemática (datos científicos, unidades al año, enfermedades) */}
        <Problematic />

        {/* 5. La importancia de donar (qué es la sangre, 450ml salvan 3 vidas) */}
        <Importance />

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

        {/* 12. Formulario para ser donante con carnet digital */}
        <DonorForm />

        {/* 13. Frases motivadoras inspiracionales */}
        <QuotesBanner />
      </main>

      {/* 14. Footer (Jayla Lozano y Neici Muñoz / Grupo AELORIA) */}
      <Footer />
    </div>
  )
}
