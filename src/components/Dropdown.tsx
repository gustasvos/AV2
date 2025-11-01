interface DropdownProps {
  label: string
  name: string
  options: string[]
  value: string
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
}

export default function Dropdown({ label, name, options, value, onChange }: DropdownProps) {
  return (
    <div>
      <label htmlFor={name} className="block text-gray-700">
        {label}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full p-2 mt-1 border border-gray-300 rounded-md bg-white"
      >
        <option value="">Selecione...</option>
        {options.map((opcao) => (
          <option key={opcao} value={opcao}>
            {opcao}
          </option>
        ))}
      </select>
    </div>
  )
}


