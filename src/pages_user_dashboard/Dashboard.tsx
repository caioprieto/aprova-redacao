import NavbarUserDashboard from "../components/NavbarUserDashboard"
import { User, ShoppingCart, Search, Send, SignalMedium, ShieldCheck, Binoculars, CalendarDays } from "lucide-react"

export default function UserDashboard() {
  return (
    <>
      <main className="ml-72">
        <header className="h-24 border-b border-gray-300 flex items-center px-10 justify-between">
          <h2 className="text-2xl font-medium text-black">
            Caio Hideki Prieto
          </h2>

          <div className="flex gap-4">
            <button className="p-2 rounded-lg hover:scale-110">
              <Search size={24}/>
            </button>

            <button className="p-2 rounded-lg hover:scale-110">
              <ShoppingCart size={24}/>
            </button>

            <button className="p-2 rounded-lg hover:scale-110">
              <User size={24}/>
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 p-10">
          {/* card */}
          <div className="group border border-gray-300 p-6 rounded-xl bg-white text-center justify-center items-center">
            <div className="flex justify-center items-center mb-4 mt-4 text-1xl ml-0">
              <Send size={25}/>
            </div>

            <h2 className="font-semibold text-3xl text-gray-900">
              8
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              Redações enviadas
            </p>
          </div>

          {/* card */}
          <div className="group border border-gray-300 p-6 rounded-xl bg-white text-center justify-center items-center">
            <div className="flex justify-center items-center mb-4 text-1xl ml-5">
              <SignalMedium size={45}/>
            </div>

            <h3 className="font-semibold text-3xl text-gray-900">
              850
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Nota média
            </p>
          </div>

          {/* card */}
          <div className="group border border-gray-300 p-6 rounded-xl bg-white text-center justify-center items-center">
            <div className="flex justify-center items-center mb-4 mt-4 text-2xl">
              <CalendarDays size={28}/>
            </div>

            <h3 className="font-semibold text-3xl text-gray-900">
              23
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Dias de estudo
            </p>

          </div>

          {/* card */}
          <div className="group border border-gray-300 p-6 rounded-xl bg-white text-center">
            <div className="flex justify-center items-center mb-4 mt-4  text-2xl">
              <Binoculars size={30}/>
            </div>

            <h3 className="font-semibold text-3xl text-gray-900">
              40
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Aulas assistidas
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5 pl-10 pr-10">
          <div className="group border border-gray-300 p-6 rounded-xl hover:bg-gray-200 justify-center items-center">
            <div className="flex justify-between">
              <h2 className="text-1xl font-medium text-black">
                Curso em andamento
              </h2>

              <p className="font-medium text-blue-600 cursor-pointer">
                + Ver todos
              </p>
            </div>
          </div>

          <div className="group border border-gray-300 p-6 rounded-xl bg-white text-center justify-center items-center">

          </div>
        </div>

        <div className="p-10">
          <NavbarUserDashboard />
        </div>
      </main>
    </>
  )
}