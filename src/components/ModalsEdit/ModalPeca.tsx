import { useState } from "react"
import Modal from "../Modal"
import Dropdown from "../Dropdown"
import Button from "../Button"
import { TipoPeca, StatusPeca } from "../../utils/enums"

interface ModalPecaProps {
  peca: any
  onClose: () => void
  onSave: (updated: any) => void
  onDelete?: (id: number | string) => void
}

export default function ModalPeca({ peca, onClose, onSave, onDelete }: ModalPecaProps) {
  const [dados, setDados] = useState({ ...peca })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setDados((prev) => ({ ...prev, [name]: value }))
  }

  const handleSave = () => {
    onSave(dados)
  }

  const handleDelete = () => {
    if (window.confirm("Tem certeza que deseja excluir esta peça?")) {
      onDelete?.(dados.id || "")
      onClose()
    }
  }

  const statusOptions = Object.values(StatusPeca)
  const tipoOptions = Object.values(TipoPeca)

  return (
    <Modal title={`Editar Peça: ${dados.nome || ""}`} onClose={onClose}>
      <div className="flex flex-col gap-4">
        {/* Nome */}
        <div>
          <label className="block text-gray-700">Nome</label>
          <input
            type="text"
            name="nome"
            value={dados.nome}
            onChange={handleChange}
            className="w-full p-2 mt-1 border border-gray-300 rounded-md"
          />
        </div>

        {/* Fornecedor */}
        <div>
          <label className="block text-gray-700">Fornecedor</label>
          <input
            type="text"
            name="fornecedor"
            value={dados.fornecedor}
            onChange={handleChange}
            className="w-full p-2 mt-1 border border-gray-300 rounded-md"
          />
        </div>

        {/* Tipo */}
        <Dropdown
          label="Tipo"
          name="tipo"
          value={dados.tipo}
          onChange={handleChange}
          options={tipoOptions}
        />

        {/* Status */}
        <Dropdown
          label="Status"
          name="status"
          value={dados.status}
          onChange={(e) => {
            const ordem = ["EM_PRODUCAO", "EM_TRANSPORTE", "PRONTA"]
            const atualIdx = ordem.indexOf(dados.status)
            const novoIdx = ordem.indexOf(e.target.value)
            if (novoIdx >= atualIdx) setDados((prev) => ({ ...prev, status: e.target.value }))
          }}
          options={statusOptions}
        />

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
