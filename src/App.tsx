import './index.css'
import Navbar from '@/components/navbar/Navbar'
import Hero from '@/components/hero/Hero'
import StatsBar from '@/components/stats/StatsBar'
import Features from '@/components/features/Features'
import Security from '@/components/security/Security'
import Tokenomics from '@/components/tokenomics/Tokenomics'
import CTA from '@/components/cta/CTA'
import Footer from '@/components/footer/Footer'

function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <Navbar />
      <Hero />
      <StatsBar />
      <Features />
      <Security />
      <Tokenomics />
      <CTA />
      <Footer />
    </div>
  )
}

export default App
