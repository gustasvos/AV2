import { useAuth } from "../AuthContext"
import { useNavigate } from "react-router-dom"

export default function Header() {
  const { usuario, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <header className="bg-gray-700 text-white p-4 sticky top-0 z-10">
      <div className="container mx-auto flex justify-between items-center">
        {usuario ? (
          <span className="text-sm opacity-90">
            {usuario.nome} ({usuario.nivelPermissao})
          </span>
        ) : (
          <span />
        )}

        <h1 className="text-xl font-semibold text-center flex-1">Aerocode</h1>

        {usuario ? (
          <span
            onClick={handleLogout}
            className="text-sm cursor-pointer hover:underline"
          >
            Logout
          </span>
        ) : (
          <span />
        )}
      </div>
    </header>
  )
}
