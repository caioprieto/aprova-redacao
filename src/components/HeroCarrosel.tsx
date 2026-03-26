import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { motion } from "framer-motion"

const slides = [
  {
    image: "",
    title: "Redação do ENEM",
    description:
      "Aprenda com uma professora especialista e alcance notas altas.",
  },
  {
    image: "",
    title: "Correções detalhadas",
    description:
      "Receba feedback completo para evoluir sua escrita.",
  },
  {
    image: "",
    title: "Cursos para ENEM e vestibulares",
    description:
      "Videoaulas focadas nos vestibulares mais importantes.",
  },
]

export default function HeroCarrosel() {
  const [current, setCurrent] = useState(0)

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  return (
    <section className="relative h-[80vh] overflow-hidden text-white mt-20 bg-black">

      <motion.div
        className="flex h-full cursor-grab active:cursor-grabbing"
        animate={{ x: `-${current * 100}%` }}
        transition={{ duration: 0.8, ease: "easeInOut" }}

        drag="x"
        dragElastic={0.05}
        dragMomentum={false}

        onDragEnd={(event, info) => {
          const swipe = info.offset.x

          if (swipe < -80) {
            nextSlide()
          } else if (swipe > 80) {
            prevSlide()
          }
        }}
      >

        {slides.map((slide, index) => (
          <div
            key={index}
            className="min-w-full h-full flex items-center"
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-20 lg:px-32">

              <div className="max-w-2xl">

                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                  {slide.title}
                </h1>

                <p className="mt-6 text-lg text-gray-200">
                  {slide.description}
                </p>

                <div className="mt-10 flex gap-2 flex-wrap">
                  <button className="bg-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                    Começar agora
                  </button>

                  <button className="border border-white px-4 py-2 rounded-lg font-semibold hover:bg-white hover:text-black transition">
                    Ver cursos
                  </button>

                </div>

              </div>

            </div>
          </div>
        ))}
      </motion.div>

      {/* seta esquerda */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 bg-black/40 backdrop-blur-md p-3 rounded-full hover:bg-black/60 transition"
      >
        <ChevronLeft size={28} />
      </button>

      {/* seta direita */}
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 bg-black/40 backdrop-blur-md p-3 rounded-full hover:bg-black/60 transition"
      >
        <ChevronRight size={28} />
      </button>

      {/* indicadores */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              current === index
                ? "bg-white scale-110"
                : "bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

    </section>
  )
}