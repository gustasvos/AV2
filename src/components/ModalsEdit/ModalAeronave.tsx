import { useState } from "react"
import Modal from "../Modal"
import Dropdown from "../Dropdown"
import Button from "../Button"
import { TipoAeronave } from "../../utils/enums"

interface ModalAeronaveProps {
  aeronave: any
  onClose: () => void
  onSave: (updated: any) => void
  onDelete?: (id: string | number) => void
  pecasDisponiveis?: any[]
  etapasDisponiveis?: any[]
  testesDisponiveis?: any[]
}

export default function ModalAeronave({ aeronave, onClose, onSave, onDelete, pecasDisponiveis = [], etapasDisponiveis = [], testesDisponiveis = [] }: ModalAeronaveProps) {
  const [dados, setDados] = useState({ ...aeronave })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setDados((prev) => ({ ...prev, [name]: value }))
  }

  const handleAddRelacionamento = (campo: string, valor: string) => {
    if (!valor) return
    setDados((prev) => ({
      ...prev,
      [campo]: [...(prev[campo] || []), valor],
    }))
  }

  const handleSave = () => onSave(dados)

  const handleDelete = () => {
    if (window.confirm("Tem certeza que deseja excluir esta aeronave?")) {
      onDelete?.(dados.id || dados.codigo)
      onClose()
    }
  }

  return (
    <Modal title={`Editar Aeronave: ${dados.codigo || ""}`} onClose={onClose}>
      <div className="flex flex-col gap-4">
        {/* Modelo */}
        <div>
          <label className="block text-gray-700">Modelo</label>
          <input
            type="text"
            name="modelo"
            value={dados.modelo}
            onChange={handleChange}
            className="w-full p-2 mt-1 border border-gray-300 rounded-md"
          />
        </div>

        {/* Tipo (Dropdown com Enum) */}
        <Dropdown
          label="Tipo"
          name="tipo"
          value={dados.tipo}
          onChange={handleChange}
          options={Object.values(TipoAeronave)}
        />

        {/* Capacidade */}
        <div>
          <label className="block text-gray-700">Capacidade</label>
          <input
            type="number"
            name="capacidade"
            value={dados.capacidade}
            onChange={handleChange}
            className="w-full p-2 mt-1 border border-gray-300 rounded-md"
          />
        </div>

        {/* Alcance */}
        <div>
          <label className="block text-gray-700">Alcance</label>
          <input
            type="number"
            name="alcance"
            value={dados.alcance}
            onChange={handleChange}
            className="w-full p-2 mt-1 border border-gray-300 rounded-md"
          />
        </div>

        {/* Associação de Peças */}
        <div className="mt-2 border-t pt-3">
          <Dropdown
            label="Associar Peça (apenas prontas)"
            name="pecas"
            value=""
            onChange={(e) => handleAddRelacionamento("pecas", e.target.value)}
            options={pecasDisponiveis
              .filter((p) => p.status === "PRONTA")
              .map((p) => p.nome)}
          />
          {dados.pecas?.length > 0 && (
            <p className="text-sm text-gray-600 mt-1">
              Peças vinculadas: {dados.pecas.join(", ")}
            </p>
          )}
        </div>

        {/* Associação de Etapas */}
        <div className="border-t pt-3">
          <Dropdown
            label="Associar Etapa"
            name="etapas"
            value=""
            onChange={(e) => handleAddRelacionamento("etapas", e.target.value)}
            options={etapasDisponiveis.map((e) => e.nome)}
          />
          {dados.etapas?.length > 0 && (
            <p className="text-sm text-gray-600 mt-1">
              Etapas vinculadas: {dados.etapas.join(", ")}
            </p>
          )}
        </div>

        {/* Associação de Testes */}
        <div className="border-t pt-3">
          <Dropdown
            label="Associar Teste"
            name="testes"
            value=""
            onChange={(e) => handleAddRelacionamento("testes", e.target.value)}
            options={testesDisponiveis.map((t) => t.tipo)}
          />
          {dados.testes?.length > 0 && (
            <p className="text-sm text-gray-600 mt-1">
              Testes vinculados: {dados.testes.join(", ")}
            </p>
          )}
        </div>

        {/* Botões de ação */}
        <div className="mt-4 flex justify-end gap-3">
          <button
            onClick={handleDelete}
            className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md transition"
          >
            Excluir
          </button>
          <Button text="Salvar Alterações" onClick={handleSave} />
        </div>
      </div>
    </Modal>
  )
}
