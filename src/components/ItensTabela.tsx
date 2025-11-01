interface ItensTabelaProps {
  campos: string[]
  data: Record<string, any>[]
  className?: string
}

export default function ItensTabela({ campos, data, className }: ItensTabelaProps) {
  return (
    <>
      <div className={`grid ${className} gap-4 text-left border border-gray-300 text-black p-2 font-bold`}>
        {campos.map((campo, index) => (
          <div key={index}>{campo.charAt(0).toUpperCase() + campo.slice(1)}</div>
        ))}
      </div>

      {data.map((item, index) => (
        <div key={index} className={`grid ${className} gap-4 text-left border border-gray-300 text-black p-2`}>
          {campos.map((campo, idx) => (
            <div key={idx}>{item[campo]}</div>
          ))}
        </div>
      ))}
    </>
  )
}
