interface ItensTabelaProps {
  campos: string[]
  data: Record<string, any>[]
  className?: string
  /**
   * opcional: função chamada quando o usuário clica no valor da primeira coluna.
   * recebe o item inteiro como argumento.
   */
  onFirstColumnClick?: (item: Record<string, any>) => void
}

function formatValue(value: any) {
  if (value === undefined || value === null || value === "") return "—"
  if (Array.isArray(value)) return value.map(v => (typeof v === "object" ? JSON.stringify(v) : String(v))).join(", ")
  if (typeof value === "object") return Object.values(value).join(" / ") || JSON.stringify(value)
  return String(value)
}

export default function ItensTabela({ campos, data, className = "", onFirstColumnClick }: ItensTabelaProps) {
  return (
    <>
      {/* cabeçalho */}
      <div className={`grid ${className} gap-4 text-left border border-gray-300 text-black p-2 font-bold bg-gray-50`}>
        {campos.map((campo, index) => (
          <div key={index}>{campo.charAt(0).toUpperCase() + campo.slice(1)}</div>
        ))}
      </div>

      {/* linhas */}
      {data.length === 0 ? (
        <div className={`p-4 text-sm text-gray-500 border border-t-0 border-gray-300`}>
          Nenhum item cadastrado.
        </div>
      ) : (
        data.map((item, rowIndex) => (
          <div
            key={rowIndex}
            className={`grid ${className} gap-4 text-left border border-t-0 border-gray-300 text-black p-2 items-center`}
          >
            {campos.map((campo, colIndex) => {
              const raw = item[campo]
              const value = formatValue(raw)

              // primeira coluna clicável (se callback fornecida)
              if (colIndex === 0 && onFirstColumnClick) {
                return (
                  <div
                    key={colIndex}
                    className="text-blue-600 underline cursor-pointer select-none"
                    onClick={() => onFirstColumnClick(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") onFirstColumnClick(item)
                    }}
                  >
                    {value}
                  </div>
                )
              }

              return <div key={colIndex}>{value}</div>
            })}
          </div>
        ))
      )}
    </>
  )
}
