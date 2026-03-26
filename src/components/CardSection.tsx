import { useState } from "react"
import Card from "./Card"

export default function CardSection({ title, data, categories, limit, showPrice }) {
  const [categoria, setCategoria] = useState("all")

  const itensFiltrados = data.filter((item) =>
    categoria === "all" || item.category === categoria
  ).slice(0, limit)

  return (
    <section className="py-12">
      <div className="flex gap-6 border-b border-gray-300 pb-4 text-gray-600 font-medium justify-between">
        <h2 className="text-2xl font-medium text-black">
          {title}
        </h2>

        <div className="hidden md:flex gap-6">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setCategoria(cat.value)}
              className={`border-b-2 transition ${
                categoria === cat.value
                  ? "border-black text-black"
                  : "border-transparent hover:border-gray-400"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {itensFiltrados.map((item) => (
          <Card key={item.title} card={item} showPrice={showPrice} />
        ))}
      </div>

      <div className="mt-6">
        <a className="font-semibold cursor-pointer">
          Mostrar todos os {title} →
        </a>
      </div>
    </section>
  )
}