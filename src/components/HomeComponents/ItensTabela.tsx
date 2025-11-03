interface ItensTabelaProps {
  campos: string[]
  data: Record<string, any>[]
  className?: string
  onRowClick?: (item: Record<string, any>) => void
}

function formatValue(value: any) {
  if (value === undefined || value === null || value === "") return "—"
  if (Array.isArray(value))
    return value
      .map(v => (typeof v === "object" ? JSON.stringify(v) : String(v)))
      .join(", ")
  if (typeof value === "object")
    return Object.values(value).join(" / ") || JSON.stringify(value)
  return String(value)
}

export default function ItensTabela({ campos, data, className = "", onRowClick }: ItensTabelaProps) {
  return (
    <div className="rounded-lg overflow-hidden border border-gray-300">
      <div
        className={`grid ${className} gap-4 text-left bg-gray-100 text-gray-700 p-3 font-semibold border-b border-gray-300`}
      >
        {campos.map((campo, index) => (
          <div key={index}>
            {campo.charAt(0).toUpperCase() + campo.slice(1)}
          </div>
        ))}
      </div>

      {data.length === 0 ? (
        <div className="p-4 text-sm text-gray-500 text-center">
          Nenhum item cadastrado.
        </div>
      ) : (
        data.map((item, rowIndex) => (
          <div
            key={rowIndex}
            className={`grid ${className} gap-4 text-left p-3 border-t border-gray-200 text-gray-800 transition-colors duration-150 hover:bg-gray-50 cursor-pointer`}
            onClick={() => onRowClick?.(item)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") onRowClick?.(item)
            }}
          >
            {campos.map((campo, colIndex) => (
              <div key={colIndex}>{formatValue(item[campo])}</div>
            ))}
          </div>
        ))
      )}
    </div>
  )
}
