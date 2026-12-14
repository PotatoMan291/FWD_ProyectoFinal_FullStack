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
import logo from "../../assets/images/logo_sig_zmt.png";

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

const groups=[['General',['Inicio','Notificaciones']],['Gestión territorial',['Predios','Personas','Censos','Mapas y planes reguladores']],['Gestión administrativa',['Expedientes','Trámites','Seguimiento institucional','Concesiones','Accesos de solicitantes']],['Herramientas',['Asistentes de IA','Reportes']],['Configuración',['Administración','Gobernanza','Bitácora','Mi perfil']]];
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
    <aside className="sig-sidebar w-full h-full flex flex-col min-h-0">
      <div className="p-5 pr-12 border-b border-borde">
        <img src={logo} alt="SIG-ZMT — Gestión clara. Trámites organizados." className="sig-sidebar-logo w-full max-w-[205px] h-auto object-contain" />
        <p className="text-xs mt-3 opacity-75">Prototipo académico · Puntarenas</p>
      </div>

      <nav className="flex-1 overflow-y-auto p-3">
        {(applicant?[['Portal del solicitante',applicantMenu.map(i=>i.label)]]:groups).map(([group,labels])=>{const items=labels.map(label=>menu.find(i=>i.label===label)).filter(i=>i&&(i.path==='/ia'?(hasPermission('ia.rag')||hasPermission('ia.publico')):(!i.permission||hasPermission(i.permission))));return items.length>0&&<section key={group} className="mb-3"><p className="sig-sidebar-group text-[10px] tracking-wider font-semibold px-3 py-2 uppercase">{group}</p>{items.map(item=>{const Icon=item.icon;return <NavLink key={item.label} to={item.path} onClick={onNavigate} className={({isActive})=>`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm ${isActive?'sig-sidebar-active':'sig-sidebar-link'}`}><Icon size={18} className="shrink-0"/><span>{item.label}</span></NavLink>})}</section>})}
      </nav>

      <div className="p-4 border-t border-borde">
        <button
          onClick={handleLogout}
          className="sig-sidebar-link w-full flex items-center gap-3 rounded-lg px-3 py-3"
        >
          <LogOut size={18} />
          Cerrar sesión
        </button>

        <p className="text-xs opacity-65 mt-4">
          Entorno de demostración · v1.0
        </p>
      </div>
    </aside>
  );
}
