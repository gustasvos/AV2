import { useEffect, useState } from "react"
import Button from "./Button"
import FormCadastro from "./FormCadastro"
import ItensTabela from "./ItensTabela"

interface MainContentProps {
  itemSelecionado: '' | 'aeronaves' | 'funcionarios' | 'pecas' | 'etapas' | 'testes' | 'relatorio'
}

interface TituloCampos {
  titulo: string
  campos: string[]
}

export default function MainContent({ itemSelecionado }: MainContentProps) {
  const [mostrarForm, setMostrarForm] = useState(false)

  useEffect(() => {
    setMostrarForm(false)
  }, [itemSelecionado])

  const pegarTitulo = (): TituloCampos => {
    switch (itemSelecionado) {
      case "aeronaves":
        return ({ titulo: "Aeronave", campos: ["codigo", "modelo", "tipo", "alcance"] })
      case "funcionarios":
        return ({ titulo: "Funcionario", campos: ["id", "nome", "telefone", "endereco", "usuario", "senha", "nivelPermissao"] })
      case "pecas":
        return ({ titulo: "Pecas", campos: ["nome", "tipo", "fornecedor", "status"] })
      case "etapas":
        return ({ titulo: "Etapa", campos: ["nome", "prazo", "status", "funcionarios"] })
      case "testes":
        return ({ titulo: "Teste", campos: ["tipo", "resultado"] })
      case "relatorio":
        return ({ titulo: "Relatorio", campos: [] })
      default:
        return { titulo: "", campos: [] }
    }
  }


  const { titulo, campos } = pegarTitulo()

  return (
    <main className="flex-1 p-6 bg-gray-100 overflow-y-auto rounded-t-md">

      {titulo && (
        <>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">{titulo}</h2>

          <div className="space-x-4 mb-6">
            <Button text={`Cadastrar ${titulo}`} onClick={() => setMostrarForm(true)} />
            <Button text={`Editar ${titulo}`} />
            <Button text={`Listar ${titulo}`} />
            <Button text={`Deletar ${titulo}`} className="bg-red-600 hover:bg-red-700" />
          </div>

        </>
      )}

      {mostrarForm && titulo && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <FormCadastro titulo={titulo} campos={campos} />
        </div>
      )}

      {/* Renderizando a Tabela com os Itens */}
      {titulo && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <ItensTabela campos={campos} itemSelecionado={itemSelecionado} className={titulo === "Funcionario" ? "grid grid-cols-7" : "grid grid-cols-6"} />
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow-md">

        <p className="text-gray-600">
          Esta é a área do Main Content. Ela se expande para ocupar o espaço restante à
          direita da barra lateral e abaixo do Header.
        </p>



        <div className="mt-8 h-auto bg-indigo-50 p-4 rounded-md border border-indigo-200">
          Mais Conteúdo
        </div>
      </div>
    </main>
  )
}
