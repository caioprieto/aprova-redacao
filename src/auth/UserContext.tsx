import { createContext, useContext, useState } from "react"

const mockUser = {
  id: 1,
  name: "Caio Hideki Prieto",
  email: "caiohideki23@gmail.com",
  plan: "Completo",
  avatar: ""
}

const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [user, setUser] = useState(null)

  function login() {
    setUser(mockUser)
  }

  function logout() {
    setUser(null)
  }

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  return useContext(UserContext)
}
