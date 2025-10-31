export default function Sidebar() {
  return (
    <aside className="bg-gray-700 text-white w-44 flex flex-col items-center py-6 space-y-4">
      <span className="text-sm mb-2">Selecione</span>
      <button className="bg-white text-black w-32 py-1 rounded text-sm font-medium hover:bg-gray-200">
        RELATÓRIO
      </button>
      <button className="bg-white text-black w-32 py-1 rounded text-sm font-medium hover:bg-gray-200">
        ETAPA
      </button>
      <button className="bg-white text-black w-32 py-1 rounded text-sm font-medium hover:bg-gray-200">
        FUNCIONÁRIO
      </button>
      <button className="bg-white text-black w-32 py-1 rounded text-sm font-medium hover:bg-gray-200">
        PEÇA
      </button>
      <button className="bg-white text-black w-32 py-1 rounded text-sm font-medium hover:bg-gray-200">
        AERONAVE
      </button>
    </aside>
  );
}
