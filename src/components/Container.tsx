import { ReactNode } from "react"

export default function Container({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-full mx-auto px-6 md:px-10 lg:px-7 lg:ml-4">
      {children}
    </div>
  )
}
