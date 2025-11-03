import { useEffect, useState } from "react"
import Button from "../Button"
import FormCadastro from "./FormCadastro"
import ItensTabela from "./ItensTabela"

import { pecasMock, etapasMock, testesMock, aeronavesMock } from "../../utils/mocks"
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

  // controle de usuário
  const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado") || "null")
  const nivel = usuarioLogado?.nivelPermissao
  const isAdmin = nivel === "ADMIN"
  const isEngenheiro = nivel === "ENGENHEIRO"
  // const isOperador = nivel === "OPERADOR"

  const podeEditarOuCadastrar = isAdmin || isEngenheiro
  const podeVerFuncionarios = isAdmin



  useEffect(() => {
    // localStorage.clear()
    const carregarOuMockar = () => {
      try {
        const temAeronaves = localStorage.getItem("aeronaves.json")

        if (!temAeronaves) {
          const dadosIniciais: Record<string, any[]> = {
            funcionarios: [],
            pecas: pecasMock,
            etapas: etapasMock,
            testes: testesMock,
            aeronaves: aeronavesMock,
          }

          Object.entries(dadosIniciais).forEach(([chave, valor]) => {
            localStorage.setItem(`${chave}.json`, JSON.stringify(valor))
          })

          setItens(dadosIniciais)
        } else {
          const carregados: Record<string, any[]> = {}
          const chaves = ["funcionarios", "pecas", "etapas", "testes", "aeronaves"]

          chaves.forEach((chave) => {
            const dados = localStorage.getItem(`${chave}.json`)
            carregados[chave] = dados ? JSON.parse(dados) : []
          })

          setItens(carregados)
        }
      } catch (erro) {
        console.error("Erro ao carregar mocks/localStorage:", erro)
      }
    }

    carregarOuMockar()
  }, [])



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
      const novoId = novoItem.id ?? Date.now()
      const itemComId = { ...novoItem, id: novoId }

      const atualizados = {
        ...prev,
        [itemSelecionado]: [...(prev[itemSelecionado] || []), itemComId]
      }

      localStorage.setItem(`${itemSelecionado}.json`, JSON.stringify(atualizados[itemSelecionado]))
      return atualizados
    })
    setMostrarForm(false)
  }


  const handleSave = (updatedItem: any) => {
    setItens(prev => {
      const atualizados = {
        ...prev,
        [itemSelecionado]: prev[itemSelecionado].map(it =>
          it.id === updatedItem.id ? updatedItem : it
        )
      }
      localStorage.setItem(`${itemSelecionado}.json`, JSON.stringify(atualizados[itemSelecionado]))

      return atualizados
    })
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
            {(itemSelecionado === "funcionarios" ? podeVerFuncionarios : podeEditarOuCadastrar) && (
              <Button text={`Cadastrar ${titulo}`} onClick={() => setMostrarForm(true)} />
            )}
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
                className="w-full bg-green-700 hover:bg-green-800 text-white font-medium py-2 rounded-md cursor-pointer"
              />
            </div>
          ) : (
            <FormCadastro titulo={titulo} campos={campos} onSubmit={handleAddItem} />
          )}
        </div>
      )}

      {titulo && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          {itemSelecionado === "relatorio" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(itens["relatorio"] || []).length === 0 ? (
                <div className="p-4 text-sm text-gray-500 text-center col-span-full">
                  Nenhum relatório cadastrado.
                </div>
              ) : (
                itens["relatorio"].map((rel, idx) => {
                  const a = rel.aeronave
                  return (
                    <div
                      key={idx}
                      onClick={() => setItemSelecionadoTabela(a)}
                      className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg hover:scale-[1.01] transition-all cursor-pointer border border-gray-200"
                    >
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        {a.modelo} ({a.codigo})
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">
                        Tipo: <span className="font-medium">{a.tipo}</span>
                      </p>

                      <div className="text-sm text-gray-700 space-y-1">
                        <p>
                          <span className="font-semibold">Peças:</span>{" "}
                          {a.pecas?.map((p: any) => p.nome).join(", ") || "—"}
                        </p>
                        <p>
                          <span className="font-semibold">Etapas:</span>{" "}
                          {a.etapas?.map((e: any) => e.nome).join(", ") || "—"}
                        </p>
                        <p>
                          <span className="font-semibold">Testes:</span>{" "}
                          {a.testes?.map((t: any) => t.tipo).join(", ") || "—"}
                        </p>
                      </div>

                      <div className="mt-4 border-t pt-2 text-xs text-gray-500">
                        Capacidade: {a.capacidade} | Alcance: {a.alcance}
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          ) : (
            <ItensTabela
              campos={campos}
              data={itens[itemSelecionado] || []}
              className={titulo === "Funcionário" ? "grid grid-cols-7" : "grid grid-cols-6"}
              onRowClick={(item) => {
                const podeAbrir =
                  itemSelecionado === "funcionarios"
                    ? podeVerFuncionarios
                    : podeEditarOuCadastrar

                if (!podeAbrir) {
                  alert("Você não tem permissão para editar este item.")
                  return
                }
                setItemSelecionadoTabela(item.aeronave || item)
              }}
            />
          )}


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

              {itemSelecionado === "funcionarios" && isAdmin && (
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
