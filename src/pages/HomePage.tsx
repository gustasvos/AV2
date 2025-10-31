import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Content from "../components/MainContent";

export default function HomePage() {
  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <Header />

      {/* Área principal */}
      <div className="flex flex-1">
        <Sidebar />
        <Content />
      </div>
    </div>
  );
}
