import { useState } from "react"
import Modal from "../Modal"
import Dropdown from "../Dropdown"
import { NivelPermissao } from "../../utils/enums"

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
}

export default function ModalFuncionario({ funcionario, onClose, onSave }: ModalFuncionarioProps) {
  const [editado, setEditado] = useState<Funcionario>(funcionario)

  const handleChange = (e) => {
    const { name, value } = e.target
    setEditado({ ...editado, [name]: value })
  }

  const handleSubmit = () => onSave(editado)

  return (
    <Modal title="Editar Funcionário" onClose={onClose}>
      <div className="space-y-3">
        <input name="nome" value={editado.nome} onChange={handleChange} className="input" placeholder="Nome" />
        <input name="telefone" value={editado.telefone} onChange={handleChange} className="input" placeholder="Telefone" />
        <input name="endereco" value={editado.endereco} onChange={handleChange} className="input" placeholder="Endereço" />
        <Dropdown
          label="Nível de Permissão"
          name="nivelPermissao"
          value={editado.nivelPermissao}
          onChange={handleChange}
          options={Object.values(NivelPermissao)}
        />
        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="btn-cancelar">Cancelar</button>
          <button onClick={handleSubmit} className="btn-salvar">Salvar</button>
        </div>
      </div>
    </Modal>
  )
}
