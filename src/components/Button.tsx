type ButtonProps = {
  text: string
  type?: "button" | "submit" | "reset"
  onClick?: () => void
  className?: string
}

export default function Button({ text, type = "button", onClick, className }: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`bg-gray-800 text-white font-medium p-2 rounded-md hover:bg-gray-700 transition-colors cursor-pointer ${className}`}
      >
      {text}
    </button>
  )
}
