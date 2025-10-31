type ButtonProps = {
  text: string
  type?: "button" | "submit" | "reset"
  onClick?: () => void
}

export default function Button({ text, type = "button", onClick }: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="bg-gray-800 text-white font-medium py-2 rounded-md hover:bg-gray-700 transition-colors cursor-pointer"
    >
      {text}
    </button>
  )
}