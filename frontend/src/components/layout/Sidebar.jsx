import {confirmLogout,notifyError} from "../ui/Feedback";
import {
  LayoutDashboard,
  MapPin,
  Users,
  ClipboardList,
  FolderOpen,
  FileText,
  Building2,
  ScrollText,
  Map,
  Bell,
  ChartNoAxesCombined,
  Bot,
  ShieldCheck,
  Settings,
  LogOut,
} from "lucide-react";

import { NavLink } from "react-router-dom";

import useAuth from "../../hooks/useAuth";

const internalMenu = [
  {label:"Bitácora",icon:ClipboardList,permission:"auditoria.leer",path:"/auditoria"},
  {label:"Gobernanza",icon:ShieldCheck,permission:"gobernanza.gestionar",path:"/gobernanza"},
  {label:"Accesos de solicitantes", icon:ShieldCheck, permission:"expedientes.gestionar", path:"/portal/gestion"},
  {
    label: "Inicio",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    label: "Predios",
    icon: MapPin,
    permission: "predios.leer",
    path: "/predios",
  },
  {
    label: "Personas",
    icon: Users,
    permission: "personas.leer",
    path: "/personas",
  },
  {
    label: "Censos",
    icon: ClipboardList,
    permission: "censos.leer",
    path: "/censos",
  },
  {
    label: "Expedientes",
    path: "/expedientes",
    icon: FolderOpen,
    permission: "expedientes.leer",
  },
  {
    label: "Trámites",
    path: "/tramites",
    icon: FileText,
    permission: "tramites.leer",
  },
  {
    label: "Seguimiento institucional",
    icon: Building2,
    permission: "seguimiento.leer",
    path: "/seguimiento/tecnica",
  },
  {
    label: "Concesiones",
    icon: ScrollText,
    permission: "concesiones.leer",
    path: "/concesiones",
  },
  {
    label: "Mapas y planes reguladores",
    icon: Map,
    permission: "mapas.leer",
    path: "/mapas",
  },
  {
    label: "Notificaciones",
    icon: Bell,
    permission: "notificaciones.leer",
    path: "/notificaciones",
  },
  {
    label: "Reportes",
    icon: ChartNoAxesCombined,
    permission: "reportes.leer",
    path: "/reportes",
  },
  {
    label: "Asistentes de IA",
    icon: Bot,
    permission: "ia.rag",
    path: "/ia",
  },
  {
    label: "Administración",
    path: "/administracion",
    icon: ShieldCheck,
    permission: "usuarios.gestionar",
  },
  {
    label: "Mi perfil",
    path: "/perfil",
    icon: Settings,
    permission: "perfil.gestionar",
  },
];

const applicantMenu = [
  {
    label: "Inicio",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    label: "Mis expedientes",
    path: "/portal/expedientes",
    icon: FolderOpen,
    permission: "portal.consultar",
  },
  {
    label: "Mis requisitos",
    path: "/portal/requisitos",
    icon: ClipboardList,
    permission: "portal.consultar",
  },
  {
    label: "Notificaciones",
    icon: Bell,
    permission: "notificaciones.leer",
    path: "/notificaciones",
  },
  {
    label: "Mi perfil",
    path: "/perfil",
    icon: Users,
    permission: "perfil.gestionar",
  },
];

export default function Sidebar({ onNavigate }) {
  const { user, logout, hasPermission } = useAuth();

  const applicant = user.rol === "solicitante";

  const menu = applicant ? applicantMenu : internalMenu;

  const handleLogout = async () => {
    onNavigate?.();
    const result = await confirmLogout();
    if (!result.isConfirmed) return;
    const closed = await logout();

    if (!closed) {
      void notifyError(
        "No fue posible cerrar la sesión en el servidor. Intentá nuevamente.",
      );
    }
  };

  return (
    <aside className="bg-petroleo text-white w-64 h-full flex flex-col">
      <div className="p-6 pr-12 border-b border-white/10">
        <p className="font-heading text-2xl font-bold">SIG-ZMT</p>

        <p className="text-white/70 text-xs mt-2">
          Municipalidad de Puntarenas
        </p>
      </div>

      <nav className="flex-1 overflow-y-auto p-3">
        <p className="text-arena text-[10px] tracking-widest font-semibold px-3 py-4">
          {applicant ? "PORTAL DEL SOLICITANTE" : "GESTIÓN ADMINISTRATIVA"}
        </p>

        {menu

          .filter((item) => !item.permission || hasPermission(item.permission))

          .map((item) => {
            const Icon = item.icon;

            if (!item.path) {
              return (
                <div
                  key={item.label}
                  title="Módulo pendiente de implementación"
                  className="flex items-center gap-3 px-3 py-3 text-white/55 text-sm"
                >
                  <Icon size={18} />

                  <span>{item.label}</span>
                </div>
              );
            }

            return (
              <NavLink
                key={item.label}
                to={item.path}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-3 rounded-lg text-sm ${
                    isActive ? "bg-turquesa text-white" : "hover:bg-white/10"
                  }`
                }
              >
                <Icon size={18} />

                {item.label}
              </NavLink>
            );
          })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-white/10"
        >
          <LogOut size={18} />
          Cerrar sesión
        </button>

        <p className="text-xs text-white/60 mt-4">
          Entorno de demostración · v1.0
        </p>
      </div>
    </aside>
  );
}
