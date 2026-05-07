import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Solution from './components/Solution'
import KPIShowcase from './components/KPIShowcase'
import Analytics from './components/Analytics'
import RBAC from './components/RBAC'
import BusinessValue from './components/BusinessValue'
import TechArchitecture from './components/TechArchitecture'
import Deployment from './components/Deployment'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-navy-950">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <KPIShowcase />
      <Analytics />
      <RBAC />
      <BusinessValue />
      <TechArchitecture />
      <Deployment />
      <CTA />
      <Footer />
    </div>
  )
}
