import { useNavigate } from "react-router-dom"
import { useParams } from "react-router-dom"
import { useState } from "react"
import { cursos } from "../data/cursos"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import Container from "../components/Container"
import SumarryCurso from "../components/SummaryCurso"
import logoImage from "../assets/logo_preto.png"

import { Star, GraduationCap, Clock, ArrowUpNarrowWide, ShieldCheck, BookOpenText, ArrowLeft, Play } from "lucide-react"

export default function CursoDetailPage() {
  const { id } = useParams()
  const curso = cursos.find((item) => item.id === Number(id))

  if (!curso) {
    return <div>Curso não encontrado</div>
  }

  const [showPlayer, setShowPlayer] = useState(false)
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <div className="border-b bg-slate-50 border-slate-200 ">
          <Container>
            <div className="grid lg:grid-cols-5 gap-6 lg:gap-12 py-20 lg:py-20 mt-6 lg:mt-10">
              {/* COLUNA DIREITA */}
              <div className="hidden lg:block lg:col-span-2 order-2 lg:order-2 lg:sticky lg:top-24 h-fit">
                <div className="bg-white rounded-xl overflow-hidden border border-gray-300">
                  {showPlayer ? (
                    <iframe
                      className="w-full h-56 md:h-72 lg:h-80"
                      src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                      title="Preview do curso"
                      allowFullScreen
                    />
                  ) : (
                    <div className="relative">
                      <img
                        src={logoImage}
                        className="w-full h-56 md:h-72 lg:h-80 object-cover"
                      />

                      <button
                        onClick={() => setShowPlayer(true)}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <div className="bg-white/60 backdrop-blur border border-gray-300 rounded-full p-4 shadow-lg hover:scale-110 transition">
                          <Play size={20} className="text-gray-900" />
                        </div>
                      </button>
                    </div>
                  )}

                  <div className="p-6">
                    <button onClick={() => navigate("/assinaturas")} className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium">
                      Iniciar assinatura
                    </button>

                    <p className="text-xs text-gray-500 mt-3 text-center">
                      A partir de R$ 19,99 por mês
                    </p>
                  </div>
                </div>
              </div>

              {/* COLUNA ESQUERDA */}
              <div className="lg:col-span-3 space-y-8 order-1 lg:order-1">
                {/* HERO */}
                <div className="border border-gray-300 p-6 md:p-10 bg-white rounded-lg">
                  <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-sm text-gray-600 hover:text-black mb-4"
                  >
                    <ArrowLeft size={16}/>
                    <span className="font-medium">Voltar para Cursos</span>
                  </button>

                  <h1 className="text-3xl md:text-3xl font-semibold leading-tight">
                    {curso.title}
                  </h1>

                  <p className="text-gray-600 mt-4 md:mt-6 text-base md:text-lg max-w-xl">
                    {curso.description}
                  </p>

                  <div className="flex flex-col md:flex-row md:justify-between gap-6 mt-6">
                    <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Star size={20}/> <span className="font-medium">4.8</span>
                        <span>(1243 avaliações)</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <GraduationCap size={24}/> <span>2130 alunos</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Clock size={19}/> <span>8h de conteúdo</span>
                      </div>

                    </div>

                    {/* botões */}
                    <div className="flex gap-3 hidden lg:block">
                      <button
                        onClick={() => setShowPlayer(true)}
                        className="flex items-center gap-2 px-4 py-2 border border-gray-300 hover:border-black hover:bg-black hover:text-white rounded-lg transition font-medium"
                      >
                        Ver conteúdo gratuito
                      </button>
                    </div>

                    {/* PLAYER MOBILE */}
                    <div className="lg:hidden mt-6 rounded-xl overflow-hidden border border-gray-300">
                      {showPlayer ? (
                        <iframe
                          className="w-full h-56"
                          src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                          title="Preview do curso"
                          allowFullScreen
                        />
                      ) : (
                        <div className="relative">
                          <img
                            src={logoImage}
                            className="w-full h-56 object-cover"
                          />

                          <button
                            onClick={() => setShowPlayer(true)}
                            className="absolute inset-0 flex items-center justify-center"
                          >
                            <div className="bg-white/60 backdrop-blur border border-gray-300 rounded-full p-4 shadow-lg hover:scale-110 transition">
                              <Play size={20} className="text-gray-900" />
                            </div>
                          </button>
                        </div>
                      )}
                      <div className="p-6">
                        <button onClick={() => navigate("/assinaturas")} className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium">
                          Iniciar assinatura
                        </button>

                        <p className="text-xs text-gray-500 mt-3 text-center">
                          A partir de R$ 19,99 por mês
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3 CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* card */}
                  <div className="group border border-slate-200 p-6 rounded-xl bg-white text-center hover:shadow-lg hover:-translate-y-1 transition-all">
                    <div className="flex justify-center mb-4 text-2xl">
                      <ArrowUpNarrowWide size={40}/>
                    </div>

                    <h3 className="font-semibold text-gray-900">
                      Tempo de conteúdo
                    </h3>

                    <p className="text-sm text-gray-500 mt-2">
                      8 horas de aulas para dominar o conteúdo.
                    </p>

                  </div>

                  {/* card */}
                  <div className="group border border-slate-200 p-6 rounded-xl bg-white text-center hover:shadow-lg hover:-translate-y-1 transition-all">
                    <div className="flex justify-center mb-4 text-2xl">
                      <ShieldCheck size={40}/>
                    </div>

                    <h3 className="font-semibold text-gray-900">
                      Certificado de conclusão
                    </h3>

                    <p className="text-sm text-gray-500 mt-2">
                      Receba um certificado ao concluir todas as aulas do curso.
                    </p>

                  </div>

                  {/* card */}
                  <div className="group border border-slate-200 p-6 rounded-xl bg-white text-center hover:shadow-lg hover:-translate-y-1 transition-all">
                    <div className="flex justify-center mb-4 text-2xl">
                      <BookOpenText size={40}/>
                    </div>

                    <h3 className="font-semibold text-gray-900">
                      Material exclusivo
                    </h3>

                    <p className="text-sm text-gray-500 mt-2">
                      Apostilas, exercícios e conteúdos extras para reforçar o aprendizado.
                    </p>

                  </div>

                </div>

                <SumarryCurso curso={curso} />

                <div className="border border-gray-300 p-6 md:p-10 bg-white rounded-lg sm:grid-cols-2 lg:grid-cols-3">
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-blue-600 hover:underline cursor-pointer">
                      Vanessa Gonçalves Anadão
                    </h3>

                    <p className="text-sm text-gray-500">
                      Especialista em Língua Portuguesa e Redação
                    </p>
                  </div>

                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-shrink-0">
                      <img
                        src="https://i.pravatar.cc/120"
                        className="w-24 h-24 rounded-full object-cover"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-gray-700">
                      <div className="flex items-center gap-2">
                        ⭐ <span>5 Classificação do instrutor</span>
                      </div>

                      <div className="flex items-center gap-2">
                        📝 <span>76.175 avaliações</span>
                      </div>

                      <div className="flex items-center gap-2">
                        👨‍🎓 <span>297.465 alunos</span>
                      </div>

                      <div className="flex items-center gap-2">
                        📚 <span>92 cursos</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 text-gray-600 text-sm leading-relaxed space-y-4">
                    <p>
                      Fernando Amaral has over 15 years of hands-on experience working on real-world
                      data projects across multiple industries. He is actively involved in the job
                      market, designing and delivering production-grade data and AI solutions used
                      by companies in their daily operations.
                    </p>

                    <p>
                      He is the author of several books on Data Science and has published dozens of
                      technical articles and educational videos focused on both data engineering
                      and AI-driven business solutions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </main>

      <Footer />
    </div>
  )
}