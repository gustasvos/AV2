import { useState } from "react"
import Dropdown from "../Dropdown"
import {
  TipoAeronave,
  TipoPeca,
  StatusPeca,
  StatusEtapa,
  NivelPermissao,
  TipoTeste,
  ResultadoTeste,
} from "../../utils/enums"

interface FormCadastroProps {
  titulo: string
  campos: string[]
  onSubmit: (data: Record<string, string>) => void
}

export default function FormCadastro({ titulo, campos, onSubmit }: FormCadastroProps) {
  const [formData, setFormData] = useState<Record<string, string>>(
    campos.reduce((acc, campo) => {
      acc[campo] = ""
      return acc
    }, {} as Record<string, string>)
  )

  const [erros, setErros] = useState<string[]>([])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // onSubmit(formData)
    // setFormData(campos.reduce((acc, campo) => ({ ...acc, [campo]: "" }), {}))
    const camposVazios = Object.entries(formData).filter(([_, valor]) => valor.trim() === "").map(([campo]) => campo)

    if (camposVazios.length > 0) {
      console.warn("Preencha todos os campos para cadastrar: ", camposVazios)
      setErros(camposVazios)
      return
    }

    setErros([])
    onSubmit(formData)
    setFormData(campos.reduce((acc, campo) => ({ ...acc, [campo]: "" }), {}))

  }

  // Mapeia campos -> enums
  const mapCampoToEnum = (campo: string): string[] | null => {
    switch (campo) {
      case "tipo":
        if (titulo === "Aeronave") return Object.values(TipoAeronave)
        if (titulo === "Peça") return Object.values(TipoPeca)
        if (titulo === "Teste") return Object.values(TipoTeste)
        break
      case "status":
        if (titulo === "Peça") return Object.values(StatusPeca)
        if (titulo === "Etapa") return Object.values(StatusEtapa)
        break
      case "nivelPermissao":
        return Object.values(NivelPermissao)
      case "resultado":
        return Object.values(ResultadoTeste)
      default:
        return null
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {campos.map((campo) => {
        const opcoes = mapCampoToEnum(campo)
        const label = campo.charAt(0).toUpperCase() + campo.slice(1)
        const temErro = erros.includes(campo)

        return opcoes ? (
          <div key={campo}>
            <Dropdown
              key={campo}
              label={label}
              name={campo}
              options={opcoes}
              value={formData[campo] || ""}
              onChange={handleChange}
            />
            {temErro && <p className="text-red-600 text-sm mt-1"> Campo obrigatório</p>}
          </div>
        ) : (
          <div key={campo}>
            <label htmlFor={campo} className="block text-gray-700">
              {label}
            </label>
            <input
              type="text"
              id={campo}
              name={campo}
              value={formData[campo] || ""}
              onChange={handleChange}
              className={`w-full p-2 mt-1 border border-gray-300 rounded-md ${temErro ? "border-red-500" : "border-gray-300"
                }`}
              placeholder={`Digite o ${campo.toLowerCase()}`}
            />
            {temErro && <p className="text-red-600 text-sm mt-1">Campo obrigatório</p>}
          </div>
        )
      })}

      <div className="mt-6">
        <button
          type="submit"
          className="w-full bg-green-700 hover:bg-green-800 text-white font-medium py-2 rounded-md cursor-pointer"
        >
          Cadastrar {titulo}
        </button>
      </div>
    </form>
  )
}
