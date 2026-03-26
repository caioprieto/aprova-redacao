import { Facebook, Instagram, Youtube, Linkedin } from "lucide-react"
import logoImage from "../assets/logo.png"

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-300 bg-black text-white">
      <div className="max-w-full mx-auto px-6 md:px-10 lg:px-7 lg:ml-5 py-10">

        <div className="flex flex-col md:flex-row justify-between gap-10">

          <div>
            <div className="h-16 w-[165px] overflow-hidden flex items-center">
              <img
                src={logoImage}
                alt="Aprova Redação"
                className="h-100 w-auto object-cover mt-2"
              />
            </div>

            <p className="text-sm text-gray-500 mt-2 max-w-xs">
              Plataforma especializada em preparação para as redações
              dos principais vestibulares.
            </p>
          </div>

          <div className="flex gap-10 text-sm">

            <div className="flex flex-col gap-2">
              <span className="font-medium text-white">
                Plataforma
              </span>

              <a className="text-gray-500 hover:text-white">Cursos</a>
              <a className="text-gray-500 hover:text-white">Temas de redação</a>
              <a className="text-gray-500 hover:text-white">Resultados</a>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-medium text-white">
                Institucional
              </span>

              <a className="text-gray-500 hover:text-white">Sobre</a>
              <a className="text-gray-500 hover:text-white">Indique e ganhe</a>
              <a className="text-gray-500 hover:text-white">Seja corretor</a>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-medium text-white">
                Legal
              </span>

              <a className="text-gray-500 hover:text-white">Termos de uso</a>
              <a className="text-gray-500 hover:text-white">Política de privacidade</a>
            </div>

          </div>
        </div>

        <div className="border-t border-gray-900 mt-10 flex flex-col md:flex-row justify-between items-center gap-4">

          <span className="text-sm text-gray-500 mt-3">
            © {new Date().getFullYear()} Aprova Redação
          </span>

          <div className="flex gap-4 text-gray-500 mt-3">
            <a className="hover:text-white transition"><Facebook size={20}/></a>
            <a className="hover:text-white transition"><Instagram size={20}/></a>
            <a className="hover:text-white transition"><Youtube size={20}/></a>
            <a className="hover:text-white transition"><Linkedin size={20}/></a>
          </div>

        </div>

      </div>
    </footer>
  )
}