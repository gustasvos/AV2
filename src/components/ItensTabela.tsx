import { NivelPermissao, ResultadoTeste, StatusEtapa, StatusPeca, TipoAeronave, TipoPeca, TipoTeste } from "../utils/enums"

interface ItensTabelaProps {
  campos: string[]
  itemSelecionado: string
  className?: string
}

type DadosItem = Record<string, string | number>

const mockData: Record<string, any[]> = {
  aeronaves: [
    { codigo: "A1", modelo: "Modelo A", tipo: TipoAeronave.COMERCIAL, alcance: "1000 km" },
    { codigo: "A2", modelo: "Modelo B", tipo: TipoAeronave.MILITAR, alcance: "1200 km" },
  ],
  funcionarios: [
    { codigo: "F1", nome: "Funcionario A", cargo: "Cargo A", status: NivelPermissao.ADMIN, departamento: "TI", salario: "R$ 5000", dataAdmissao: "01/01/2020" },
    { codigo: "F2", nome: "Funcionario B", cargo: "Cargo B", status: NivelPermissao.ENGENHEIRO, departamento: "RH", salario: "R$ 4000", dataAdmissao: "15/03/2019" },
  ],
  pecas: [
    { nome: "Peça A", tipo: TipoPeca.NACIONAL, fornecedor: "Fornecedor A", status: StatusPeca.EM_PRODUCAO },
    { nome: "Peça B", tipo: TipoPeca.IMPORTADA, fornecedor: "Fornecedor B", status: StatusPeca.PRONTA },
  ],
  etapas: [
    { nome: "Etapa A", prazo: "30 dias", status: StatusEtapa.PENDENTE, funcionarios: "Funcionario A" },
    { nome: "Etapa B", prazo: "20 dias", status: StatusEtapa.CONCLUIDA, funcionarios: "Funcionario B" },
  ],
  testes: [
    { tipo: TipoTeste.ELETRICO, resultado: ResultadoTeste.APROVADO },
    { tipo: TipoTeste.HIDRAULICO, resultado: ResultadoTeste.REPROVADO },
  ],
}

export default function ItensTabela({ campos, itemSelecionado, className }: ItensTabelaProps) {
  const data = mockData[itemSelecionado] || [];

  return (
    <>
      <div className={`grid ${className} gap-4 text-left border border-gray-300 text-black p-2 font-bold`}>
        {campos.map((campo, index) => (
          <div key={index}>{campo.charAt(0).toUpperCase() + campo.slice(1)}</div>
        ))}
      </div>

      {data.map((item, index) => (
        <div key={index} className={`grid ${className} gap-4 text-left border border-gray-300 text-black p-2`}>
          {campos.map((campo, index) => (
            <div key={index}>{item[campo]}</div>
          ))}
        </div>
      ))}
    </>
  )
}

