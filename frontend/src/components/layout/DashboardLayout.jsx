import { useEffect, useRef, useState } from "react";

import { Outlet } from "react-router-dom";

import { X } from "lucide-react";

import Sidebar from "./Sidebar";

import Header from "./Header";

export default function DashboardLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuButtonRef = useRef(null);

  const closeButtonRef = useRef(null);

  const sidebarRef = useRef(null);

  const openMenu = () => {
    setMenuOpen(true);
  };

  const closeMenu = () => {
    setMenuOpen(false);

    menuButtonRef.current?.focus();
  };

  useEffect(() => {
    if (!menuOpen) return;

    closeButtonRef.current?.focus();

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (document.querySelector(".swal2-container")) return;
      if (event.key === "Escape") {
        setMenuOpen(false);

        menuButtonRef.current?.focus();
      }

      if (event.key === "Tab") {
        const focusable = sidebarRef.current?.querySelectorAll(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex="0"]',
        );

        if (!focusable?.length) return;

        const first = focusable[0];

        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();

          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();

          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <div className="min-h-screen bg-fondo">
      {/* Fondo oscuro */}

      <div
        aria-hidden="true"
        onClick={closeMenu}
        className={`
                    fixed inset-0 z-40
                    bg-black/40
                    transition-opacity duration-300
                    motion-reduce:transition-none

                    ${
                      menuOpen
                        ? "opacity-100 cursor-pointer"
                        : "opacity-0 pointer-events-none"
                    }
                `}
      />

      {/* Menú lateral animado */}

      <div
        id="main-sidebar"
        ref={sidebarRef}
        role="dialog"
        aria-label="Menú de navegación"
        aria-modal={menuOpen ? true : undefined}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`
                    fixed inset-y-0 left-0 z-50
                    w-64 h-full
                    bg-petroleo shadow-2xl
                    transform
                    transition-transform duration-300
                    ease-in-out
                    motion-reduce:transition-none

                    ${menuOpen ? "translate-x-0" : "-translate-x-full"}
                `}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={closeMenu}
          aria-label="Cerrar menú"
          className="absolute top-4 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-lg text-white hover:bg-white/10 transition-colors"
        >
          <X size={22} />
        </button>

        <Sidebar onNavigate={closeMenu} />
      </div>

      {/* Contenido principal */}

      <div inert={menuOpen} className="min-h-screen flex flex-col">
        <Header
          onMenu={openMenu}
          menuOpen={menuOpen}
          menuButtonRef={menuButtonRef}
        />

        <main className="flex-1 w-full p-5 md:p-8">
          <Outlet />
        </main>

        <footer className="border-t border-borde px-6 py-4 text-xs text-muted">
          SIG-ZMT · FWD Costa Rica · Prototipo académico 2026
        </footer>
      </div>
    </div>
  );
}
