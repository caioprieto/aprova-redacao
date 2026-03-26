import CardSection from "./CardSection"
import { cursos } from "../data/cursos"

type Props = {
  limit?: number
}

export default function Cursos({ limit }: Props) {
  return (
    <CardSection
      title="Cursos"
      data={cursos}
      categories={[
        { label: "Todos", value: "all" },
        { label: "Lançamentos", value: "news" },
        { label: "Extensivos", value: "extensivo" },
        { label: "Enem", value: "enem" },
        { label: "Unicamp", value: "unicamp" },
        { label: "Unesp", value: "unesp" }
      ]}
      showPrice={false}
      limit={limit}
    />
  )
}
