import Navbar from "../components/Navbar"
import Container from "../components/Container"
import Footer from "../components/Footer"
// import Regras from "../components/Regras"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">

      <Navbar />

      <main className="flex-1">
        <Container>
          <div className="mt-20">
            {/* <Regras /> */}
          </div>
        </Container>
      </main>

      <Footer />

    </div>
  )
}