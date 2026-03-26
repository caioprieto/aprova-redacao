import { useUser } from "../auth/UserContext"
import { useNavigate } from "react-router-dom"

export default function Login() {
  const { login } = useUser()
  const navigate = useNavigate()

  function handleLogin() {
    login()
    navigate("/dashboard")
  }

  return (
    <div className="p-10">
      <button
        onClick={handleLogin}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg"
      >
        Entrar (mock)
      </button>
    </div>
  )
}
