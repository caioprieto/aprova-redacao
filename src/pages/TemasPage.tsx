import Navbar from "../components/Navbar"
import Container from "../components/Container"
import Redacoes from "../components/Redacoes"
import Footer from "../components/Footer"

export default function TemasPage() {
  return (
    <div className="min-h-screen flex flex-col">

      <Navbar />

      <main className="flex-1">
        <Container>
          <div className="mt-20">
            <Redacoes />
          </div>
        </Container>
      </main>

      <Footer />

    </div>
  )
}