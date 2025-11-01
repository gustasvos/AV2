import Header from "../components/HomeComponents/Header"
import Sidebar from "../components/HomeComponents/Sidebar"
import MainContent from "../components/HomeComponents/MainContent"
import { useState } from "react"

type itemSelecionado = '' | 'aeronaves' | 'funcionarios' | 'pecas' | 'etapas' | 'testes' | 'relatorio'

export default function HomePage() {
    const [itemSelecionado, setItemSelecionado] = useState<itemSelecionado>("")

    const handleItemClick = (item: itemSelecionado) => {
        setItemSelecionado(item)
    }

  return (
    <div className="h-screen flex flex-col bg-gray-700">
      {/* Header */}
      <Header />

      {/* Área principal */}
      <div className="flex flex-1">
        <Sidebar itemSelecionado={itemSelecionado} handleItemClick={handleItemClick}/>
        <MainContent itemSelecionado={itemSelecionado} />
      </div>
    </div>
  )
}
