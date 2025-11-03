import { useState } from "react"
import Modal from "../Modal"
import Dropdown from "../Dropdown"
import Button from "../Button"
import { TipoTeste, ResultadoTeste } from "../../utils/enums"

interface ModalTesteProps {
  teste: {
    id?: number | string
    tipo?: string
    resultado?: string
    observacoes?: string
    [k: string]: any
  }
  onClose: () => void
  onSave: (updated: any) => void
}

export default function ModalTeste({ teste, onClose, onSave }: ModalTesteProps) {
  const [dados, setDados] = useState({ ...teste })

  const isFinalizado =
    dados.resultado === ResultadoTeste.APROVADO ||
    dados.resultado === ResultadoTeste.REPROVADO

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target

    if (isFinalizado) return

    if (name === "resultado") {
      const atual = dados.resultado ?? ResultadoTeste.NAO_REALIZADO
      if (atual !== ResultadoTeste.NAO_REALIZADO) return

      if (
        value === ResultadoTeste.APROVADO ||
        value === ResultadoTeste.REPROVADO ||
        value === ResultadoTeste.NAO_REALIZADO
      ) {
        setDados(prev => ({ ...prev, resultado: value }))
      }
      return
    }

    setDados(prev => ({ ...prev, [name]: value }))
  }

  const handleSave = () => {
    if (
      dados.resultado &&
      !Object.values(ResultadoTeste).includes(dados.resultado as ResultadoTeste)
    ) {
      return
    }
    onSave(dados)
  }

  return (
    <Modal title={`Editar Teste: ${dados.tipo || ""}`} onClose={onClose}>
      <div className="flex flex-col gap-4">
        <Dropdown
          label="Tipo do Teste"
          name="tipo"
          value={dados.tipo || ""}
          onChange={handleChange}
          options={Object.values(TipoTeste)}
        />

        <Dropdown
          label="Resultado"
          name="resultado"
          value={dados.resultado || ResultadoTeste.NAO_REALIZADO}
          onChange={handleChange}
          options={Object.values(ResultadoTeste)}
        />

        <div>
          <label className="block text-gray-700">Observações</label>
          <textarea
            name="observacoes"
            value={dados.observacoes || ""}
            onChange={handleChange}
            disabled={isFinalizado}
            className={`w-full p-2 mt-1 border border-gray-300 rounded-md resize-none ${
              isFinalizado ? "bg-gray-100 cursor-not-allowed" : ""
            }`}
          />
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <Button
              text="Salvar Alterações"
              onClick={handleSave}
              disabled={isFinalizado && false} // ainda mostrar botão mesmo quando bloqueado (mas desativá-lo)
            />
          </div>

          {isFinalizado && (
            <p className="text-sm text-gray-500 mt-2">
              Este teste está finalizado ({dados.resultado}) e não pode ser editado.
            </p>
          )}
        </div>
      </div>
    </Modal>
  )
}
