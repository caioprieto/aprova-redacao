import { useState } from "react"
import { Check } from "lucide-react"

export default function PricingSection() {
  const [yearly, setYearly] = useState(true)

  const plans = [
    {
      name: "Free",
      price: 0,
      highlight: false,
      features: [
        "Somente liberado a compra de redações individuais"
      ],
      button: "Começar grátis"
    },
    {
      name: "Econômico",
      price: 26,
      highlight: false,
      features: [
        "Cursos ilimitados",
        "5 redações inclusas",
        "Comentários",
        "Acesso em todo material exclusivo",
        "+ 1000 repertórios"
      ],
      button: "Testar 7 dias"
    },
    {
      name: "Completo",
      price: 58,
      highlight: true,
      features: [
        "Cursos ilimitados",
        "Redações ilimitadas",
        "Comentários",
        "Acesso em todo material exclusivo",
        "+ 1000 repertórios"
      ],
      button: "Testar 7 dias"
    }
  ]

  return (
    <section className="py-10">
      <div className="mx-auto border-b border-gray-300">
        {/* titulo */}
        <div className="flex justify-between border-b border-gray-300">
          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Planos que evoluem com seu projeto
            </h2>

            <p className="text-gray-600 mb-5">
              Escolha o plano ideal para aprender e melhorar para os vestibulares
            </p>
          </div>

          {/* toggle */}
          <div className="flex items-center gap-3 mt-0">

            <span className={!yearly ? "font-semibold" : "text-gray-500"}>
              Mensal
            </span>

            <button
              onClick={() => setYearly(!yearly)}
              className={`w-12 h-6 flex items-center rounded-full transition ${
                yearly ? "bg-blue-600" : "bg-gray-300"
              }`}
            >
              <div
                className={`bg-white w-5 h-5 rounded-full shadow transform transition ${
                  yearly ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>

            <span className={yearly ? "font-semibold" : "text-gray-500"}>
              Anual
            </span>

          </div>

        </div>

        {/* grid planos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 mb-10">
          {plans.map((plan) => {
            const price = yearly
              ? Math.round(plan.price * 0.7)
              : plan.price

            return (
              <div
                key={plan.name}
                className={`rounded-xl border p-10 bg-white flex flex-col min-h-[500px] ${
                  plan.highlight
                    ? "bg-blue-50 border-blue-700 shadow-xl scale-[1.05]"
                    : "border-gray-200"
                }
                  ${plan.name === "Econômico"
                  ? "bg-yellow-50 border-yellow-200"
                  : "border-gray-200"
                }`}
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
                  Recomendado
                </div>

                {/* nome */}
                <h3 className="text-lg font-semibold mb-4">
                  {plan.name}
                </h3>

                {/* preço */}
                <div className="mb-6">
                  <span className="text-4xl font-bold">
                    R$ {price}
                  </span>

                  <span className="text-gray-500 text-sm ml-2">
                    /mês
                  </span>
                </div>

                {/* botão */}
                <button
                  className={`w-full py-3 rounded-lg font-medium mb-6 transition 
                    ${plan.highlight ? "bg-blue-600 text-white hover:bg-blue-700" : "border border-gray-300 hover:bg-gray-100"}
                    ${plan.name === "Econômico" ? "border-yellow-500" : ""}
                  `}
                >
                  {plan.button}
                </button>

                {/* features */}
                <ul className="space-y-3 text-sm text-gray-700 flex-1">

                  {plan.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2"
                    >
                      <Check size={16} className="text-green-500"/>
                      {feature}
                    </li>
                  ))}

                </ul>

              </div>
            )
          })}

        </div>

      </div>

    </section>
  )
}