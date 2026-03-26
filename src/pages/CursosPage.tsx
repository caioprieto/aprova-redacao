import Navbar from "../components/Navbar"
import Container from "../components/Container"
import Cursos from "../components/Cursos"
import Footer from "../components/Footer"

export default function CursosPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Container>
          <div className="mt-20">
            <Cursos />
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  )
}