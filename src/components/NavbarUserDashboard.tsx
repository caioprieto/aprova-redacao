import { User, ShoppingCart, Search } from "lucide-react"
import logoImage from "../assets/logo_preto.png"
import { useUser } from "../auth/UserContext"

export default function NavbarDashboard() {
  const { logout } = useUser()

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-white border-r border-gray-300 flex flex-col items-center z-40">
      <a href="/" className="h-24 w-full overflow-hidden flex items-center justify-center border-b border-gray-300">
        <img
          src={logoImage}
          alt="Aprova Redação"
          className="h-48 w-auto object-cover mt-2 ml-0 mb-0"
        />
      </a>

      {/* MENU */}
      <nav className="mt-10 flex flex-col gap-6 w-full px-8 text-gray-700 font-medium">
        <a href="/dashboard" className="hover:text-blue-600 transition">
          Dashboard
        </a>

        <a href="#" className="hover:text-blue-600 transition">
          Meus cursos
        </a>

        <a href="#" className="hover:text-blue-600 transition">
          Minhas redações
        </a>

        <a href="#" className="hover:text-blue-600 transition">
          Resultados
        </a>

        <a href="#" className="hover:text-blue-600 transition">
          Dúvidas
        </a>

        <a href="/" className="hover:text-blue-600 transition">
          Continuar navegando
        </a>

      </nav>

      {/* ICONS BOTTOM */}
      <div className="mt-auto mb-10 flex gap-4">
        <button className="p-2 hover:bg-gray-100 rounded-lg">
          <Search size={24}/>
        </button>

        <button className="p-2 hover:bg-gray-100 rounded-lg">
          <ShoppingCart size={24}/>
        </button>

        <button onClick={logout}>
          Sair
        </button>
      </div>

    </aside>
  )
}