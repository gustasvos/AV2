import { useState } from "react"
import Modal from "../Modal"
import Dropdown from "../Dropdown"
import Button from "../Button"
import { TipoTeste, ResultadoTeste } from "../../utils/enums"

interface ModalTesteProps {
  teste: any
  onClose: () => void
  onSave: (updated: any) => void
}

export default function ModalTeste({ teste, onClose, onSave }: ModalTesteProps) {
  const [dados, setDados] = useState({ ...teste })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setDados((prev) => ({ ...prev, [name]: value }))
  }

  const handleSave = () => {
    onSave(dados)
  }

  const bloqueado =
    dados.resultado === ResultadoTeste.APROVADO ||
    dados.resultado === ResultadoTeste.REPROVADO

  return (
    <Modal title={`Editar Teste: ${dados.tipo || ""}`} onClose={onClose}>
      <div className="flex flex-col gap-4">
        {/* Tipo */}
        <Dropdown
          label="Tipo do Teste"
          name="tipo"
          value={dados.tipo}
          onChange={handleChange}
          options={Object.values(TipoTeste)}
        />

        {/* Resultado */}
        <Dropdown
          label="Resultado"
          name="resultado"
          value={dados.resultado}
          onChange={handleChange}
          options={Object.values(ResultadoTeste)}
        />

        {/* Campo Observações */}
        <div>
          <label className="block text-gray-700">Observações</label>
          <textarea
            name="observacoes"
            value={dados.observacoes || ""}
            onChange={handleChange}
            disabled={bloqueado}
            className={`w-full p-2 mt-1 border border-gray-300 rounded-md resize-none ${
              bloqueado ? "bg-gray-100 cursor-not-allowed" : ""
            }`}
          />
        </div>

        <div className="mt-4">
          <Button
            text="Salvar Alterações"
            onClick={handleSave}
            disabled={bloqueado}
          />
          {bloqueado && (
            <p className="text-sm text-gray-500 mt-2">
              Este teste está finalizado e não pode ser editado.
            </p>
          )}
        </div>
      </div>
    </Modal>
  )
}
