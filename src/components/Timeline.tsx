import { BookOpen, PenTool, MessageCircleCheck, Trophy } from "lucide-react"

const steps = [
  {
    icon: BookOpen,
    title: "Assista às aulas",
    description: "Aprenda estrutura, argumentação e repertório para a redação."
  },
  {
    icon: PenTool,
    title: "Escreva sua redação",
    description: "Pratique com temas reais inspirados no ENEM e vestibulares."
  },
  {
    icon: MessageCircleCheck,
    title: "Receba correção detalhada",
    description: "Nossa equipe corrige sua redação com comentários completos."
  },
  {
    icon: Trophy,
    title: "Evolua sua nota",
    description: "Aplique o feedback e avance até atingir 900+."
  }
]

export default function Timeline() {
  return (
    <section className="mt-10 mb-10">
      <div className="max-w-full mx-auto px-6">
        <div className="relative grid md:grid-cols-4 gap-12">
          <div className="hidden md:block absolute top-8 left-0 right-0 h-[2px] bg-gray-200"></div>

          {steps.map((step, index) => {
            const Icon = step.icon

            return (
              <div key={index} className="relative text-center group">

                <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-full bg-white shadow-md border group-hover:scale-110 transition">
                  <Icon size={32} className="text-blue-600"/>
                </div>

                <h3 className="mt-6 font-semibold text-lg">
                  {step.title}
                </h3>

                <p className="text-sm text-gray-600 mt-2">
                  {step.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
