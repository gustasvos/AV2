interface SidebarProps {
    itemSelecionado: '' | 'aeronaves' | 'funcionarios' | 'pecas' | 'etapas' | 'testes' | 'relatorio'
    handleItemClick: (item: '' | 'aeronaves' | 'funcionarios' | 'pecas' | 'etapas' | 'testes' | 'relatorio') => void
}

export default function Sidebar({ itemSelecionado, handleItemClick }: SidebarProps) {
    return (
        <aside className="bg-gray-700 text-white w-64 min-w-[16rem] h-full shrink-0 shadow-xl">
            <div className="p-4 border-b border-gray-600">
                <h3 className="text-lg font-bold">Menu Principal</h3>
            </div>

            <nav className="p-4">
                <ul className="space-y-2">
                    {['aeronaves', 'funcionarios', 'pecas', 'etapas', 'testes', 'relatorio'].map((item) => (
                        <li key={item}>
                            <a
                                href={`#${item}`}
                                className={`block p-2 rounded hover:bg-gray-600 ${itemSelecionado === item ? 'bg-gray-600' : ''}`}
                                onClick={(e) => {
                                    e.preventDefault()
                                    handleItemClick(item)
                                }}
                            >
                                {item.charAt(0).toUpperCase() + item.slice(1)}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    )
}
