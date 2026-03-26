import Navbar from "../components/Navbar"
import Container from "../components/Container"
import Footer from "../components/Footer"
import PricingSection from "../components/PricingSection"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">

      <Navbar />

      <main className="flex-1">
        <Container>
          <div className="mt-20">
            <PricingSection />
          </div>
        </Container>
      </main>

      <Footer />

    </div>
  )
}