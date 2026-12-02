import { Menu, UserCircle } from "lucide-react";

import useAuth from "../../hooks/useAuth";

const roleLabels = {
  administrador: "Administrador",

  funcionario: "Funcionario ZMT",

  jefatura: "Jefatura",

  solicitante: "Solicitante",
};

export default function Header({ onMenu }) {
  const { user } = useAuth();

  return (
    <header className="bg-white border-b border-borde px-5 py-4 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenu}
          aria-label="Abrir menú"
          className="lg:hidden text-petroleo"
        >
          <Menu size={24} />
        </button>

        <span className="font-medium text-petroleo">SIG-ZMT</span>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="font-semibold text-sm">{user.nombre}</p>

          <p className="text-xs text-muted">{roleLabels[user.rol]}</p>
        </div>

        <UserCircle size={35} className="text-turquesa" />
      </div>
    </header>
  );
}
