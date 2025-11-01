import { useState } from "react"
import Modal from "../Modal"
import Dropdown from "../Dropdown"
import Button from "../Button"
import { StatusEtapa } from "../../utils/enums"

interface ModalEtapaProps {
  etapa: any
  funcionarios: any[]
  onClose: () => void
  onSave: (updated: any) => void
}

export default function ModalEtapa({
  etapa,
  funcionarios = [],
  onClose,
  onSave,
}: ModalEtapaProps) {
  const [dados, setDados] = useState({ ...etapa })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setDados((prev) => ({ ...prev, [name]: value }))
  }

  const handleAddFuncionario = (func: string) => {
    if (!func) return
    setDados((prev) => ({
      ...prev,
      funcionarios: [...(prev.funcionarios || []), func],
    }))
  }

  const handleSave = () => {
    onSave(dados)
  }

  const statusOptions = Object.values(StatusEtapa)

  return (
    <Modal title={`Editar Etapa: ${dados.nome || ""}`} onClose={onClose}>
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

        {/* Prazo */}
        <div>
          <label className="block text-gray-700">Prazo</label>
          <input
            type="date"
            name="prazo"
            value={dados.prazo}
            onChange={handleChange}
            className="w-full p-2 mt-1 border border-gray-300 rounded-md"
          />
        </div>

        {/* Status (seguindo enum + regra de avanço) */}
        <Dropdown
          label="Status"
          name="status"
          value={dados.status}
          onChange={(e) => {
            const novoStatus = e.target.value
            const ordem = ["PENDENTE", "ANDAMENTO", "CONCLUIDA"]
            const atualIdx = ordem.indexOf(dados.status)
            const novoIdx = ordem.indexOf(novoStatus)
            // só permite avançar
            if (novoIdx >= atualIdx) setDados((prev) => ({ ...prev, status: novoStatus }))
          }}
          options={statusOptions}
        />

        {/* Associação de Funcionários */}
        <div className="mt-2 border-t pt-3">
          <Dropdown
            label="Adicionar Funcionário à Etapa"
            name="funcionarios"
            value=""
            onChange={(e) => handleAddFuncionario(e.target.value)}
            options={funcionarios.map((f) => f.nome)}
          />

          {dados.funcionarios?.length > 0 && (
            <p className="text-sm text-gray-600 mt-1">
              Funcionários: {dados.funcionarios.join(", ")}
            </p>
          )}
        </div>

        <div className="mt-4">
          <Button text="Salvar Alterações" onClick={handleSave} />
        </div>
      </div>
    </Modal>
  )
}
