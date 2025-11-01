import Modal from "../Modal";

function renderListField(array: any[] | undefined, propName?: string, emptyText = "Nenhuma item cadastrado.") {
  if (!array || array.length === 0) return emptyText;
  // Se for array de strings
  if (array.every((el) => typeof el === "string")) {
    return (array as string[]).join(", ");
  }
  // Se for array de objetos, tentar usar propName (ex: nome ou tipo). Se não existir, stringify
  return array
    .map((el) => {
      if (!el) return "";
      if (propName && el[propName]) return String(el[propName]);
      if (el.nome) return String(el.nome);
      if (el.tipo) return String(el.tipo);
      return JSON.stringify(el);
    })
    .filter(Boolean)
    .join(", ") || emptyText;
}

interface ModalRelatorioProps {
  aeronave: any;
  onClose: () => void;
}

export default function ModalRelatorio({ aeronave, onClose }: ModalRelatorioProps) {
  if (!aeronave) return null;

  return (
    <Modal title={`Relatório da Aeronave - Código: ${aeronave.codigo || aeronave.id || ""}`} onClose={onClose}>
      <div className="font-mono text-sm text-gray-800 whitespace-pre-line">
        Cliente: {aeronave.cliente || "N/A"}
        {"\n"}Data de Entrega: {aeronave.dataEntrega || "N/A"}

        {"\n\n"}Detalhes da Aeronave:
        {"\n"}  Código: {aeronave.codigo ?? "N/A"}
        {"\n"}  Modelo: {aeronave.modelo ?? "N/A"}
        {"\n"}  Tipo: {aeronave.tipo ?? "N/A"}
        {"\n"}  Capacidade: {aeronave.capacidade ?? "N/A"}
        {"\n"}  Alcance: {aeronave.alcance ?? "N/A"}

        {"\n"}  Peças: {renderListField(aeronave.pecas, "nome", "Nenhuma peça cadastrada.")}
        {"\n"}  Etapas: {renderListField(aeronave.etapas, "nome", "Nenhuma etapa cadastrada.")}
        {"\n"}  Testes: {renderListField(aeronave.testes, "tipo", "Nenhum teste cadastrado.")}
      </div>

      {/* Se quiser, pode também renderizar listas separadas mais visuais abaixo */}
      <div className="mt-4">
        <h3 className="font-semibold">Peças Utilizadas:</h3>
        <p className="text-sm text-gray-700">{renderListField(aeronave.pecas, "nome", "Nenhuma peça cadastrada.")}</p>

        <h3 className="mt-3 font-semibold">Etapas Realizadas:</h3>
        <p className="text-sm text-gray-700">{renderListField(aeronave.etapas, "nome", "Nenhuma etapa cadastrada.")}</p>

        <h3 className="mt-3 font-semibold">Testes Realizados:</h3>
        <p className="text-sm text-gray-700">{renderListField(aeronave.testes, "tipo", "Nenhum teste cadastrado.")}</p>
      </div>
    </Modal>
  );
}
