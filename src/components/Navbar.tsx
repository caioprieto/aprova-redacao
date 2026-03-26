import { useState } from "react"
import { Menu, X } from "lucide-react"
import { User, ShoppingCart, Search } from "lucide-react"
import logoImage from "../assets/logo_preto.png"
import { useLocation } from "react-router-dom"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const isLogged = true

  const menus = [
    { label: "Sobre", href: "/about" },
    { label: "Indique e ganhe", href: "/shared" },
    { label: "Resultados", href: "/results" },
    { label: "Assinaturas", href: "/assinaturas" },
    { label: "Temas de redação", href: "/temas" },
    { label: "Cursos", href: "/cursos" }
  ]

  return (
    <nav className="fixed top-0 left-0 w-full backdrop-blur-md bg-white/70 border-b border-gray-200 z-50">
      <div className="max-w-full mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-10">
          <a href="/" className="h-12 w-[165px] overflow-hidden flex items-center">
            <img
              src={logoImage}
              alt="Aprova Redação"
              className="h-100 w-auto object-cover mt-2 ml-0"
            />
          </a>

          <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
            {menus.map((menu) => (

              <a
                key={menu.href}
                href={menu.href}
                className={`border-b-2 transition ${
                  location.pathname.startsWith(menu.href)
                    ? "border-black text-black"
                    : "border-transparent hover:border-gray-400"
                }`}
              >
                {menu.label}
              </a>
            ))}
          </ul>
        </div>

        <div className="hidden md:flex items-center">
          <ul className="hidden md:flex items-center gap-1 text-gray-800 font-medium">
            {isLogged ? (

              <>
                <button className="p-2 hover:bg-gray-100 rounded-lg hover:scale-110">
                  <Search size={26} />
                </button>

                <button className="p-2 hover:bg-gray-100 rounded-lg hover:scale-110">
                  <ShoppingCart size={26} />
                </button>

                <button className="p-2 hover:bg-gray-100 rounded-lg hover:scale-110">
                  <User size={28} />
                </button>

                <a
                  href="/dashboard"
                  className="bg-blue-600 text-white px-4 py-2 ml-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Área do Aluno
                </a>
              </>

            ) : (

              <>
                <a
                  href="#"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Começar agora
                </a>

                <a
                  href="#"
                  className="flex items-center gap-2 px-4 py-2 border hover:border-black hover:bg-black hover:text-white rounded-lg transition"
                >
                  <User size={18} />
                  Já possui conta?
                </a>
              </>

            )}
          </ul>
        </div>

        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28}/> : <Menu size={28}/>}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden px-6 pb-6 pt-4 border-t">
          <ul className="flex flex-col gap-5 text-gray-700 font-medium">
            <a
              href="#sobre"
              onClick={() => setIsOpen(false)}
              className="hover:text-blue-600 transition"
            >
              Sobre
            </a>

            <a
              href="#indique"
              onClick={() => setIsOpen(false)}
              className="hover:text-blue-600 transition"
            >
              Indique e ganhe
            </a>

            <a
              href="#resultados"
              onClick={() => setIsOpen(false)}
              className="hover:text-blue-600 transition"
            >
              Resultados
            </a>

            <a
              href="#temas"
              onClick={() => setIsOpen(false)}
              className="hover:text-blue-600 transition"
            >
              Temas de redação
            </a>

            <a
              href="#cursos"
              onClick={() => setIsOpen(false)}
              className="hover:text-blue-600 transition"
            >
              Cursos
            </a>

            {/* área de usuário */}

            <div className="pt-4 border-t flex flex-col gap-4">

              {isLogged ? (

                <>

                  <button className="flex items-center gap-3">
                    <Search size={22} />
                    Buscar
                  </button>

                  <button className="flex items-center gap-3">
                    <ShoppingCart size={22} />
                    Carrinho
                  </button>

                  <button className="flex items-center gap-3">
                    <User size={22} />
                    Minha conta
                  </button>

                </>

              ) : (

                <>

                  <a
                    href="#"
                    className="bg-blue-600 text-white px-4 py-3 rounded-lg text-center"
                  >
                    Começar agora
                  </a>

                  <a
                    href="#"
                    className="flex items-center justify-center gap-2 border px-4 py-3 rounded-lg"
                  >
                    <User size={18} />
                    Já possui conta?
                  </a>
                </>
              )}
            </div>
          </ul>
        </div>
      )}
    </nav>
  )
}