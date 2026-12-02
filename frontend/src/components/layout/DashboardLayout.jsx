import { useEffect, useState } from "react";

import { Outlet } from "react-router-dom";

import { X } from "lucide-react";

import Sidebar from "./Sidebar";

import Header from "./Header";

export default function DashboardLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <div className="min-h-screen bg-fondo">
      <div className="hidden lg:block fixed inset-y-0 left-0">
        <Sidebar />
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Cerrar menú"
            className="absolute inset-0 bg-black/40"
            onClick={() => setMenuOpen(false)}
          />

          <div className="relative h-full w-64">
            <button
              aria-label="Cerrar navegación"
              className="absolute right-3 top-4 text-white"
              onClick={() => setMenuOpen(false)}
            >
              <X size={20} />
            </button>

            <Sidebar onNavigate={() => setMenuOpen(false)} />
          </div>
        </div>
      )}

      <div className="lg:ml-64 min-h-screen flex flex-col">
        <Header onMenu={() => setMenuOpen(true)} />

        <main className="flex-1 p-5 md:p-8">
          <Outlet />
        </main>

        <footer className="border-t border-borde px-6 py-4 text-xs text-muted">
          SIG-ZMT · FWD Costa Rica · Prototipo académico 2026
        </footer>
      </div>
    </div>
  );
}
