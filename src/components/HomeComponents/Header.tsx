import { useEffect, useState } from "react"
import { useAuth } from "../AuthContext"
import { useNavigate } from "react-router-dom"

interface Usuario {
  nome: string
  nivelPermissao: string
}

export default function Header() {
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const navigate = useNavigate()


  useEffect(() => {
    const usuarioLogado = localStorage.getItem("usuarioLogado")
    if (usuarioLogado) {
      setUsuario(JSON.parse(usuarioLogado))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("usuarioLogado")
    navigate("/")
  }

  return (
    <header className="bg-gray-700 text-white p-4 flex items-center justify-between sticky top-0 z-10">
      <div className="text-sm font-medium">
        {usuario ? `${usuario.nome} (${usuario.nivelPermissao})` : ""}
      </div>

      <h1 className="text-xl font-semibold text-center flex-1">Aerocode</h1>

      <button
        onClick={handleLogout}
        className="text-sm font-medium text-white hover:text-gray-300 transition"
      >
        Logout
      </button>
    </header>
  )
}
