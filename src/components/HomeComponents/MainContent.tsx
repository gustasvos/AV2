import { useEffect, useState } from "react"
import Button from "../Button"
import FormCadastro from "./FormCadastro"
import ItensTabela from "./ItensTabela"

import ModalAeronave from "../ModalsEdit/ModalAeronave"
import ModalEtapa from "../ModalsEdit/ModalEtapa"
import ModalFuncionario from "../ModalsEdit/ModalFuncionario"
import ModalRelatorio from "../ModalsEdit/ModalRelatorio"
import ModalTeste from "../ModalsEdit/ModalTeste"
import ModalPeca from "../ModalsEdit/ModalPeca"
import Dropdown from "../Dropdown"

interface MainContentProps {
  itemSelecionado: '' | 'aeronaves' | 'funcionarios' | 'pecas' | 'etapas' | 'testes' | 'relatorio'
}

interface TituloCampos {
  titulo: string
  campos: string[]
}

export default function MainContent({ itemSelecionado }: MainContentProps) {
  const [mostrarForm, setMostrarForm] = useState(false)
  const [itens, setItens] = useState<Record<string, any[]>>({})
  const [itemSelecionadoTabela, setItemSelecionadoTabela] = useState<Record<string, any> | null>(null)
  const [aeronaveSelecionada, setAeronaveSelecionada] = useState<any | null>(null)

  useEffect(() => {
    setMostrarForm(false)
    setAeronaveSelecionada(null)
  }, [itemSelecionado])

  const pegarTitulo = (): TituloCampos => {
    switch (itemSelecionado) {
      case "aeronaves":
        return { titulo: "Aeronave", campos: ["codigo", "modelo", "tipo", "capacidade", "alcance"] }
      case "funcionarios":
        return { titulo: "Funcionário", campos: ["id", "nome", "telefone", "endereco", "usuario", "senha", "nivelPermissao"] }
      case "pecas":
        return { titulo: "Peça", campos: ["nome", "tipo", "fornecedor", "status"] }
      case "etapas":
        return { titulo: "Etapa", campos: ["nome", "prazo", "status"] }
      case "testes":
        return { titulo: "Teste", campos: ["tipo", "resultado"] }
      case "relatorio":
        return { titulo: "Relatório", campos: ["aeronave"] }
      default:
        return { titulo: "", campos: [] }
    }
  }

  const { titulo, campos } = pegarTitulo()

  const handleAddItem = (novoItem: Record<string, any>) => {
    setItens(prev => {
      const atualizados = {
        ...prev,
        [itemSelecionado]: [...(prev[itemSelecionado] || []), novoItem]
      }
      
      localStorage.setItem(`${itemSelecionado}.json`, JSON.stringify(atualizados[itemSelecionado]))

      return atualizados
    })
    // setItens(prev => ({
    //   ...prev,
    //   [itemSelecionado]: [...(prev[itemSelecionado] || []), novoItem]
    // }))
    setMostrarForm(false)
  }

  const handleSave = (updatedItem: any) => {
    setItens(prev => ({
      ...prev,
      [itemSelecionado]: prev[itemSelecionado].map(it =>
        it.codigo === updatedItem.codigo || it.id === updatedItem.id || it.nome === updatedItem.nome
          ? updatedItem
          : it
      )
    }))
    setItemSelecionadoTabela(null)
  }

  const handleCriarRelatorio = () => {
    if (!aeronaveSelecionada) return
    const novoRelatorio = { aeronave: aeronaveSelecionada }
    handleAddItem(novoRelatorio)
    setAeronaveSelecionada(null)
  }

  const funcionarios = itens["funcionarios"] || []
  const pecas = itens["pecas"] || []
  const etapas = itens["etapas"] || []
  const testes = itens["testes"] || []
  const aeronaves = itens["aeronaves"] || []

  return (
    <main className="flex-1 p-6 bg-gray-100 overflow-y-auto rounded-t-md">

      {titulo && (
        <>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">{titulo}</h2>

          <div className="space-x-4 mb-6">
            <Button text={`Cadastrar ${titulo}`} onClick={() => setMostrarForm(true)} />
          </div>
        </>
      )}

      {mostrarForm && titulo && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          {itemSelecionado === "relatorio" ? (
            <div className="flex flex-col gap-4">
              <Dropdown
                label="Selecionar Aeronave"
                name="aeronave"
                value={aeronaveSelecionada?.modelo || ""}
                onChange={(e) =>
                  setAeronaveSelecionada(
                    aeronaves.find((a) => a.modelo === e.target.value) || null
                  )
                }
                options={aeronaves.map((a) => a.modelo)}
              />
              <Button
                text="Criar Relatório"
                onClick={handleCriarRelatorio}
                disabled={!aeronaveSelecionada}
              />
            </div>
          ) : (
            <FormCadastro titulo={titulo} campos={campos} onSubmit={handleAddItem} />
          )}
        </div>
      )}

      {titulo && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <ItensTabela
            campos={campos}
            data={itens[itemSelecionado] || []}
            className={titulo === "Funcionário" ? "grid grid-cols-7" : "grid grid-cols-6"}
            onFirstColumnClick={(item) => setItemSelecionadoTabela(item.aeronave || item)}
          />

          {itemSelecionadoTabela && (
            <>
              {itemSelecionado === "aeronaves" && (
                <ModalAeronave
                  aeronave={itemSelecionadoTabela}
                  onClose={() => setItemSelecionadoTabela(null)}
                  onSave={handleSave}
                  pecasDisponiveis={pecas}
                  etapasDisponiveis={etapas}
                  testesDisponiveis={testes}
                />
              )}

              {itemSelecionado === "funcionarios" && (
                <ModalFuncionario
                  funcionario={itemSelecionadoTabela}
                  onClose={() => setItemSelecionadoTabela(null)}
                  onSave={handleSave}
                />
              )}

              {itemSelecionado === "pecas" && (
                <ModalPeca
                  peca={itemSelecionadoTabela}
                  onClose={() => setItemSelecionadoTabela(null)}
                  onSave={handleSave}
                />
              )}

              {itemSelecionado === "etapas" && (
                <ModalEtapa
                  etapa={itemSelecionadoTabela}
                  funcionarios={funcionarios}
                  onClose={() => setItemSelecionadoTabela(null)}
                  onSave={handleSave}
                />
              )}

              {itemSelecionado === "testes" && (
                <ModalTeste
                  teste={itemSelecionadoTabela}
                  onClose={() => setItemSelecionadoTabela(null)}
                  onSave={handleSave}
                />
              )}

              {itemSelecionado === "relatorio" && (
                <ModalRelatorio
                  aeronave={itemSelecionadoTabela}
                  onClose={() => setItemSelecionadoTabela(null)}
                />
              )}
            </>
          )}
        </div>
      )}
    </main>
  )
}
