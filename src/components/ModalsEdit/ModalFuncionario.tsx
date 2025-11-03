import { useState } from "react"
import Modal from "../Modal"
import Dropdown from "../Dropdown"
import { NivelPermissao } from "../../utils/enums"
import Button from "../Button"

interface Funcionario {
  id?: number
  nome: string
  telefone: string
  endereco: string
  usuario?: string
  senha?: string
  nivelPermissao: keyof typeof NivelPermissao | string
}

interface ModalFuncionarioProps {
  funcionario: Funcionario
  onClose: () => void
  onSave: (funcionarioAtualizado: Funcionario) => void
  onDelete?: (id: number | string) => void
}

export default function ModalFuncionario({ funcionario, onClose, onSave, onDelete }: ModalFuncionarioProps) {
  const [editado, setEditado] = useState<Funcionario>(funcionario)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setEditado({ ...editado, [name]: value })
  }

  const handleSubmit = () => onSave(editado)

  const handleDelete = () => {
    if (window.confirm("Tem certeza que deseja excluir este funcionário?")) {
      onDelete?.(editado.id || "")
      onClose()
    }
  }

  return (
    <Modal title="Editar Funcionário" onClose={onClose}>
      <div className="flex flex-col gap-4">
        <div>
          <label className="block text-gray-700">Nome</label>
          <input
            name="nome"
            value={editado.nome}
            onChange={handleChange}
            className="w-full p-2 mt-1 border border-gray-300 rounded-md"
            placeholder="Nome"
          />
        </div>

        <div>
          <label className="block text-gray-700">Telefone</label>
          <input
            name="telefone"
            value={editado.telefone}
            onChange={handleChange}
            className="w-full p-2 mt-1 border border-gray-300 rounded-md"
            placeholder="Telefone"
          />
        </div>

        <div>
          <label className="block text-gray-700">Endereço</label>
          <input
            name="endereco"
            value={editado.endereco}
            onChange={handleChange}
            className="w-full p-2 mt-1 border border-gray-300 rounded-md"
            placeholder="Endereço"
          />
        </div>

        <Dropdown
          label="Nível de Permissão"
          name="nivelPermissao"
          value={editado.nivelPermissao}
          onChange={handleChange}
          options={Object.values(NivelPermissao)}
        />

        <div className="mt-4 flex justify-end gap-3">
          <button
            onClick={handleDelete}
            className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md transition cursor-pointer"
          >
            Excluir
          </button>
          <Button text="Salvar Alterações" onClick={handleSubmit} />
        </div>
      </div>
    </Modal>
  )
}
