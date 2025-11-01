import { useState } from "react"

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    setFormData(campos.reduce((acc, campo) => ({ ...acc, [campo]: "" }), {}))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {campos.map((campo) => (
        <div key={campo}>
          <label htmlFor={campo} className="block text-gray-700">
            {campo.charAt(0).toUpperCase() + campo.slice(1)} {titulo.toLowerCase()}
          </label>
          <input
            type="text"
            id={campo}
            name={campo}
            value={formData[campo] || ""}
            onChange={handleChange}
            className="w-full p-2 mt-1 border border-gray-300 rounded-md"
            placeholder={`Digite o ${campo.toLowerCase()}`}
          />
        </div>
      ))}

      <div className="mt-6">
        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 rounded-md cursor-pointer"
        >
          Cadastrar {titulo}
        </button>
      </div>
    </form>
  )
}
