type InputFieldProps = {
  label: string
  type: string
  name: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export default function InputField({ label, type, name, value, onChange }: InputFieldProps) {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label htmlFor={name} className="text-sm font-medium text-left">
        {label}
      </label>
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="bg-gray-600 text-white p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
      />
    </div>
  )
}