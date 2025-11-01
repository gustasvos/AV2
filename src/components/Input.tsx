type InputProps = {
  label: string
  tipo: string
  nome: string
  valor: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export default function InputField({ label, tipo, nome, valor, onChange }: InputProps) {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label htmlFor={nome} className="text-sm font-medium text-left">
        {label}
      </label>
      <input
        id={nome}
        type={tipo}
        name={nome}
        value={valor}
        onChange={onChange}
        className="bg-gray-600 text-white p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
      />
    </div>
  )
}