import Navbar from "../components/Navbar"
import HeroCarrosel from "../components/HeroCarrosel"
import Cursos from "../components/Cursos"
import Container from "../components/Container"
import Regras from "../components/Regras"
import Redacoes from "../components/Redacoes"
import PricingSection from "../components/PricingSection"
import Footer from "../components/Footer"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
        <HeroCarrosel />
        <main className="flex-1">
          <Container>
            <Cursos limit={4}/>
            <Regras />
            <Redacoes />
            <PricingSection />
          </Container>
        </main>
      <Footer />
    </div>
  )
}
