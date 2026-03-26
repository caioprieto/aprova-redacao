import CardSection from "./CardSection"
import { redacoes } from "../data/redacoes"

export default function Redacoes() {
  return (
    <CardSection
      title="Temas de Redação"
      data={redacoes}
      categories={[
        { label: "Todos", value: "all" },
        { label: "Enem", value: "enem" },
        { label: "Unicamp", value: "unicamp" },
        { label: "Unesp", value: "unesp" }
      ]}
      limit={4}
      showPrice={true}
    />
  )
}
