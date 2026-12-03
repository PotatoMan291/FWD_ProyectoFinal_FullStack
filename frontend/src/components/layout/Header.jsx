import { Menu, UserCircle } from "lucide-react";

import Accessibility from "../ui/Accessibility";
import useAuth from "../../hooks/useAuth";

const roleLabels = {
  administrador: "Administrador",
  funcionario: "Funcionario ZMT",
  jefatura: "Jefatura",
  solicitante: "Solicitante",
};

export default function Header({ onMenu, menuOpen, menuButtonRef }) {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-borde px-5 py-4 flex items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <button
          ref={menuButtonRef}
          type="button"
          onClick={onMenu}
          aria-label="Abrir menú de navegación"
          aria-expanded={menuOpen}
          aria-controls="main-sidebar"
          className="w-10 h-10 flex items-center justify-center rounded-lg border border-borde text-petroleo hover:bg-fondo hover:text-turquesa transition-colors"
        >
          <Menu size={24} />
        </button>

        <div>
          <p className="font-heading font-bold text-lg text-petroleo">
            SIG-ZMT
          </p>

          <p className="hidden sm:block text-xs text-muted">
            Municipalidad de Puntarenas
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="font-semibold text-sm">{user.nombre}</p>

          <p className="text-xs text-muted">{roleLabels[user.rol]}</p>
        </div>

        <Accessibility />
        <UserCircle size={35} className="text-turquesa shrink-0" />
      </div>
    </header>
  );
}
