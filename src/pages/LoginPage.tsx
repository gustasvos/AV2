import { useCallback, useState } from "react"
import Button from "../components/Button"
import Input from "../components/Input"
import { useNavigate } from "react-router-dom"
import { AlertTriangle } from "lucide-react"
import { funcionariosMock } from "../utils/mockFuncionarios"

export default function LoginPage() {
  const [form, setForm] = useState({ login: "", password: "" })
  const [errorMessage, setErrorMessage] = useState("")
  const navigate = useNavigate()

  const handleChange = useCallback(
    (e: any) => {
      const { name, value } = e.target
      setForm((prev) => ({ ...prev, [name]: value }))
      if (errorMessage) setErrorMessage("")
    },
    [errorMessage]
  )

  const handleSubmit = useCallback(
    (e: any) => {
      e.preventDefault()

      if (!form.login || !form.password) {
        setErrorMessage("Por favor, preencha todos os campos para continuar.")
        return
      }

      const usuarioEncontrado = funcionariosMock.find(
        (f) => f.usuario === form.login && f.senha === form.password
      )

      if (!usuarioEncontrado) {
        setErrorMessage("Usuário ou senha incorretos.")
        return
      }

      // Armazena o usuário logado no localStorage
      localStorage.setItem("usuarioLogado", JSON.stringify(usuarioEncontrado))

      navigate("/home")
    },
    [form, navigate]
  )

  return (
    <div className="min-h-dvh bg-gray-400 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center gap-6 w-[330px]">
        <h1 className="text-3xl font-semibold tracking-wider">AEROCODE</h1>

        {errorMessage && (
          <div className="flex items-center gap-2 p-3 rounded-xl w-full text-sm font-medium bg-red-100 text-red-700">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
          <Input
            label="Login"
            tipo="text"
            nome="login"
            valor={form.login}
            onChange={handleChange}
          />

          <Input
            label="Password"
            tipo="password"
            nome="password"
            valor={form.password}
            onChange={handleChange}
          />

          <Button text="Entrar" type="submit" />
        </form>
        <div className="text-xs text-gray-600 mt-4 text-center border-t border-gray-200 pt-3 w-full">
          <p className="font-semibold mb-1">Usuários disponíveis para login:</p>
          <ul className="space-y-1">
            <li>
              <span className="font-medium">Administrador:</span> login: <code>admin</code> / senha: <code>admin</code>
            </li>
            <li>
              <span className="font-medium">Engenheiro:</span> login: <code>eng</code> / senha: <code>eng</code>
            </li>
            <li>
              <span className="font-medium">Operador:</span> login: <code>op</code> / senha: <code>op</code>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
