import { ChevronDown, Video, Clock } from "lucide-react"

export default function SummaryCurso({ curso }) {
  return (
    <div className="border border-gray-300 p-6 md:p-10 bg-white rounded-lg sm:grid-cols-2 lg:grid-cols-3">
      <h2 className="text-xl font-semibold mb-6">
        Conteúdo do curso
      </h2>

      <div className="space-y-1">
        {curso.modules?.map((module, index) => {
          const totalDuration = module.lessons.reduce((acc, lesson) => {
            const [m, s] = lesson.duration.split(":").map(Number)
            return acc + m + s / 60
          }, 0)

          return (
            <details
              key={index}
              open={index === 0}
              className="group border border-gray-300 rounded-lg overflow-hidden"
            >

              <summary className="flex flex-col md:grid md:grid-cols-[auto_1fr_150px] items-center cursor-pointer px-5 py-4 bg-gray-50 hover:bg-gray-200 group-open:bg-gray-200 transition gap-3">
                {/* seta */}
                <ChevronDown
                  size={18}
                  className="transition-transform duration-200 group-open:rotate-180 text-gray-400"
                />

                {/* título */}
                <div className="font-medium flex flex-wrap">
                  {module.title}
                </div>

                {/* estatísticas */}
                <div className="text-sm text-gray-500 flex flex-wrap items-center gap-3">
                  <span className="flex flex-wrap gap-1 items-center"><Video size={18}/>{module.lessons.length} aulas</span>
                  <span className="flex flex-wrap gap-1 items-center"><Clock size={16}/>{Math.round(totalDuration)} min</span>
                </div>

              </summary>

              {/* aulas */}
              <div className="divide-y">
                {module.lessons.map((lesson, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-[1fr_80px] items-center px-5 py-3 text-sm hover:bg-gray-100"
                  >
                    <div className="flex items-center gap-3 text-gray-700">
                      <div className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 text-xs">
                        {i + 1}
                      </div>

                      {lesson.title}
                    </div>

                    <div className="text-gray-500 text-xs flex flex-wrap gap-5 md:justify-end">
                      <span className="flex flex-wrap gap-2 items-center">
                        <Clock size={16}/>{lesson.duration}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </details>
          )
        })}
      </div>
    </div>
  )
}
