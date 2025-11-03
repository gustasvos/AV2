import { useState } from "react"
import { Plane, Users, Settings, Wrench, FileText, Activity, Menu } from "lucide-react"
import { NivelPermissao } from "../../utils/enums"

interface SidebarProps {
    itemSelecionado: '' | 'aeronaves' | 'funcionarios' | 'pecas' | 'etapas' | 'testes' | 'relatorio'
    handleItemClick: (item: '' | 'aeronaves' | 'funcionarios' | 'pecas' | 'etapas' | 'testes' | 'relatorio') => void
}

export default function Sidebar({ itemSelecionado, handleItemClick }: SidebarProps) {
    const [aberta, setAberta] = useState<boolean>(true)

    const toggleSidebar = () => setAberta(prev => !prev)

    const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado") || "null")
    const nivel = usuarioLogado?.nivelPermissao

    const itens = [
        { id: "aeronaves", nome: "Aeronaves", icon: Plane },
        { id: "funcionarios", nome: "Funcionários", icon: Users },
        { id: "pecas", nome: "Peças", icon: Wrench },
        { id: "etapas", nome: "Etapas", icon: Settings },
        { id: "testes", nome: "Testes", icon: Activity },
        { id: "relatorio", nome: "Relatório", icon: FileText },
    ]

    const itensVisiveis =
        nivel === NivelPermissao.OPERADOR
            ? itens.filter((item) => item.id !== "funcionarios")
            : itens

    return (
        <aside
            className={`bg-gray-700 text-white h-full shrink-0 shadow-xl transition-all duration-300 ${aberta ? "w-64" : "w-16"}`}>
            <div className={`flex items-center justify-between border-b border-gray-600 p-4 transition-all`}>
                <button
                    onClick={toggleSidebar}
                    className="text-gray-200 hover:text-white transition cursor-pointer"
                >
                    <Menu />
                </button>
                {aberta && <h3 className="text-lg font-bold text-center w-full">Menu</h3>}
            </div>

            <nav className="p-4">
                <ul className="space-y-2">
                    {itensVisiveis.map(({ id, nome, icon: Icon }) => (
                        <li key={id}>
                            <a
                                href={`#${id}`}
                                className={`flex items-center gap-3 p-2 rounded transition-colors hover:bg-gray-600 ${itemSelecionado === id ? "bg-gray-600" : ""}`}
                                onClick={(e) => {
                                    e.preventDefault()
                                    handleItemClick(id as any)
                                }}
                            >
                                <Icon size={20} />
                                {aberta && <span>{nome}</span>}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    )
}
