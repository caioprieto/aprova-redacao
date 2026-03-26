import Timeline from "../components/Timeline"

export default function Regras() {
  return (
    <>
      <div className="mt-10">
        <div className="flex gap-6 border-b border-gray-300 pb-4 text-gray-900 font-medium justify-between">
          <h2 className="text-2xl font-medium text-black">
            Como funciona o Aprova Redação?
          </h2>
        </div>

        <Timeline />
        <Timeline />
      </div>
    </>
  )
}