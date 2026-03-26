import type { CardItem } from "../types/Curso"
import { Link } from "react-router-dom"

type Props = {
  card: CardItem
  showPrice?: boolean
}

export default function Card({ card, showPrice }: Props) {
  return (
    <Link to={`/cursos/${card.id}`}>
      <div className="bg-white border rounded-xl overflow-hidden hover:shadow-lg transition">
        <img
          src={card.image}
          className="w-full h-52 object-cover"
        />

        <div className="p-4">

          <h3 className="font-semibold text-gray-800 text-sm leading-snug">
            {card.title}
          </h3>

          <p className="text-xs text-gray-500 mt-1">
            {card.description}
          </p>

          {showPrice && (
            <div className="flex gap-2 items-center mt-4">
              <span className="font-bold">
                R$ {card.value}
              </span>

              <span className="text-gray-400 line-through text-sm">
                R$ {(card.value * 2).toFixed(2)}
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}