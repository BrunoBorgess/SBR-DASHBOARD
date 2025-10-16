import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { HiMenuAlt3, HiOutlineHome, HiX } from "react-icons/hi";
import { BsClipboard2Data } from "react-icons/bs";
import { RiBarChart2Line } from "react-icons/ri";

interface MenuProps {
  onToggle?: (collapsed: boolean) => void;
}

function Menu({ onToggle }: MenuProps) {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [openMobile, setOpenMobile] = useState(false);

  const toggleSidebar = () => {
    const newState = !isCollapsed;
    setIsCollapsed(newState);
    onToggle?.(newState);
  };

  const toggleMobileMenu = () => setOpenMobile(!openMobile);

  const links = [
    { to: "/", label: "Visão Geral", icon: <HiOutlineHome /> },
    { to: "/Form", label: "Formulários", icon: <BsClipboard2Data /> },
    { to: "/Metricas", label: "Métricas", icon: <RiBarChart2Line /> },
  ];

  return (
    <>
      {/* SIDEBAR DESKTOP */}
      <aside
        className={`hidden lg:flex fixed top-0 left-0 h-screen bg-gradient-to-b from-blue-700 to-green-900 text-white shadow-lg border-r border-green-500 z-20 transition-all duration-300 ${
          isCollapsed ? "w-20" : "w-60"
        }`}
      >
        <div className="flex flex-col items-center w-full h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-green-500 w-full">
            {!isCollapsed && (
              <h1 className="text-2xl font-bold text-green-300 whitespace-nowrap">
                SBR Analytics
              </h1>
            )}
            <button
              onClick={toggleSidebar}
              className="text-white hover:text-green-300 transition"
              aria-label="Alternar menu"
            >
              <HiMenuAlt3 className="h-6 w-6" />
            </button>
          </div>

          {/* Links */}
          <nav className="flex-1 flex flex-col justify-center gap-4 p-4 w-full">
            {links.map(({ to, label, icon }) => {
              const isActive = location.pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  className={`group relative flex items-center ${
                    isCollapsed ? "justify-center" : "justify-start"
                  } gap-3 px-4 py-2 w-full rounded-lg transition duration-300 ${
                    isActive
                      ? "bg-green-600 text-white"
                      : "hover:bg-green-500 hover:text-white"
                  }`}
                  aria-label={label}
                >
                  <span className="text-2xl min-w-[24px]">{icon}</span>

                  {!isCollapsed && (
                    <span className="text-lg whitespace-nowrap">{label}</span>
                  )}

                  {isCollapsed && (
                    <span className="absolute left-full ml-3 px-2 py-1 rounded bg-green-700 text-white text-sm opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity duration-200 shadow-lg">
                      {label}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {!isCollapsed && (
            <div className="p-4 text-center text-sm text-green-200">
              &copy; {new Date().getFullYear()} SBR Analytics
            </div>
          )}
        </div>
      </aside>

      {/* BOTÃO MOBILE */}
      {!openMobile && (
        <button
          onClick={toggleMobileMenu}
          className="lg:hidden fixed top-4 left-4 z-30 bg-green-700 p-2 rounded-lg text-white shadow-md"
        >
          <HiMenuAlt3 className="w-6 h-6" />
        </button>
      )}

      {/* MENU MOBILE (dropdown top) */}
      {openMobile && (
        <div className="lg:hidden fixed top-0 left-0 w-full bg-gradient-to-b from-blue-700 to-green-900 text-white shadow-lg border-b border-green-500 z-30 animate-slideDown">
          <div className="flex items-center justify-between px-6 py-4 border-b border-green-500">
            <h1 className="text-xl font-bold text-green-300">SBR Analytics</h1>
            <button
              onClick={toggleMobileMenu}
              className="text-white hover:text-green-300 transition"
            >
              <HiX className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex flex-col gap-3 p-4">
            {links.map(({ to, label, icon }) => {
              const isActive = location.pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setOpenMobile(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition duration-300 ${
                    isActive
                      ? "bg-green-600 text-white"
                      : "hover:bg-green-500 hover:text-white"
                  }`}
                >
                  <span className="text-2xl">{icon}</span>
                  <span className="text-lg">{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}

export default Menu;
