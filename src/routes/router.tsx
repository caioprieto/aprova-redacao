import { createBrowserRouter } from "react-router-dom"

import ProtectedRoute from "./ProtectedRoute"

// Páginas do Home -> Todos podem ver
import Home from "../pages/Home"
import Login from "../pages/Login"
import CursosPage from "../pages/CursosPage"
import TemasPage from "../pages/TemasPage"
import AboutPage from "../pages/AboutPage"
import ResultPage from "../pages/ResultPage"
import SharedPage from "../pages/SharedPage"
import CursoDetailPage from "../pages/CursoDetailPage"
import AssinaturasPage from "../pages/AssinaturasPage"

// User Dashboard -> Apenas o usuário logado pode ver
import UserDashboard from "../pages_user_dashboard/Dashboard"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/dashboard",
    element: (
    <ProtectedRoute>
      <UserDashboard />
    </ProtectedRoute>
    ),
  },
  {
    path: "/cursos",
    element: <CursosPage />,
  },
  {
    path: "/temas",
    element: <TemasPage />
  },
  {
    path: "/about",
    element: <AboutPage />
  },
  {
    path: "/results",
    element: <ResultPage />
  },
  {
    path: "/shared",
    element: <SharedPage />
  },
  {
    path: "/cursos/:id",
    element: <CursoDetailPage />
  },
  {
    path: "/assinaturas",
    element: <AssinaturasPage />
  }
])
