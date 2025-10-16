import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Menu from "./componentes/Sidebar";
import Forms from "./pages/Home/Form";
import Metricas from "./pages/Metricas";

const AppRoutes = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <BrowserRouter>
      <div className="flex">
        {/* Sidebar fixa à esquerda */}
        <Menu onToggle={setIsCollapsed} />

        {/* Conteúdo principal */}
        <main
          className={`flex-1 p-6 mt-16 xl:mt-0 transition-all duration-300 ${
            isCollapsed ? "xl:ml-20" : "xl:ml-60"
          }`}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Form" element={<Forms />} />
            <Route path="/Metricas" element={<Metricas />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
};

export default AppRoutes;
