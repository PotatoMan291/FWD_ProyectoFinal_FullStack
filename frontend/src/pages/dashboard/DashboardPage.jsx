import {useEffect,useState} from "react";
import {Link} from "react-router-dom";
import api from "../../services/api";
import {Loading} from "../../components/ui/Feedback";
import {
  Users,
  UserCheck,
  FolderOpen,
  Bot,
  MapPin,
  FileText,
  Clock,
  ClipboardList,
  Bell,
  ShieldCheck,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";

const dashboardConfig = {
  administrador: {
    title: "Control de la plataforma",

    description: "Usuarios, integraciones y trazabilidad en un solo lugar.",

    cards: [
      ["Total de usuarios", Users],
      ["Usuarios activos", UserCheck],
      ["Total de expedientes", FolderOpen],
      ["Ejecuciones de IA", Bot],
    ],
  },

  funcionario: {
    title: "Gestión administrativa",

    description: "Este es el resumen de la gestión de tu oficina.",

    cards: [
      ["Predios registrados", MapPin],
      ["Trámites activos", FileText],
      ["Requisitos pendientes", ClipboardList],
      ["Próximos a vencer", Clock],
    ],
  },

  jefatura: {
    title: "Panorama de gestión",

    description: "Indicadores para dar seguimiento al trabajo de la oficina.",

    cards: [
      ["Trámites del periodo", FileText],
      ["Expedientes activos", FolderOpen],
      ["Registros censales", ClipboardList],
      ["Concesiones registradas", FileText],
    ],
  },

  solicitante: {
    title: "Mis expedientes",

    description: "Consulta tus expedientes y mantén tus requisitos al día.",

    cards: [
      ["Mis expedientes", FolderOpen],
      ["Trámites en gestión", FileText],
      ["Requisitos pendientes", ClipboardList],
      ["Nuevas notificaciones", Bell],
    ],
  },
};

export default function DashboardPage() {
  const { user } = useAuth();

  const config = dashboardConfig[user.rol];
  const keys={administrador:['usuarios','activos','expedientes','ia'],funcionario:['predios','tramites','requisitos','vencimientos'],jefatura:['tramites','expedientes','censos','concesiones'],solicitante:['expedientes','tramites','requisitos','notificaciones']}[user.rol];
  const [data,setData]=useState(null),[error,setError]=useState('');
  useEffect(()=>{let live=true;setData(null);setError('');api.get('/indicadores/dashboard').then(r=>{if(live)setData(r.data.data);}).catch(e=>{if(live)setError(e.response?.data?.message||'No fue posible consultar indicadores.');});return()=>{live=false};},[user.id,user.rol]);

  const shortcuts={administrador:[['Administración','/administracion'],['Expedientes','/expedientes'],['Asistentes IA','/ia'],['Reportes','/reportes']],funcionario:[['Predios','/predios'],['Trámites','/tramites'],['Expedientes','/expedientes'],['Notificaciones','/notificaciones']],jefatura:[['Reportes','/reportes'],['Trámites','/tramites'],['Auditoría','/auditoria'],['Concesiones','/concesiones']],solicitante:[['Mis expedientes','/portal/expedientes'],['Mis requisitos','/portal/requisitos'],['Notificaciones','/notificaciones'],['Mi perfil','/perfil']]}[user.rol];
  const firstName = user.nombre.split(" ")[0];

  return (
    <div>
      <p className="text-muted text-xs mb-4">SIG-ZMT / Inicio</p>

      <div className="mb-7">
        <h1 className="text-3xl font-bold">
          {user.rol === "funcionario" || user.rol === "solicitante"
            ? `Hola, ${firstName}`
            : config.title}
        </h1>

        <p className="text-muted mt-2">{config.description}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {config.cards.map(([title, Icon],index) => (
          <article
            key={title}
            className="bg-white rounded-xl border border-borde p-5"
          >
            <div className="flex justify-between items-start gap-3">
              <p className="text-muted text-sm">{title}</p>

              <Icon size={21} className="text-turquesa" />
            </div>

            <p className="text-3xl font-heading font-bold text-petroleo mt-4">
              {data?Number(data.metrics[keys[index]]).toLocaleString("es-CR"):"—"}
            </p>

            <p className="text-xs text-muted mt-3">{data?"Datos de PostgreSQL":error?"No disponible":"Cargando..."}</p>
          </article>
        ))}
      </div>

      <section className="bg-white border border-borde rounded-xl p-4 mt-6"><h2 className="text-xl font-semibold mb-3">Accesos rápidos</h2><div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2">{shortcuts.map(([label,to])=><Link key={to} to={to} className="border border-borde rounded-lg p-3 font-medium text-turquesa hover:bg-fondo">{label} →</Link>)}</div></section>
      <section className="bg-white border border-borde rounded-xl p-6 mt-6">
        <h2 className="text-xl font-semibold">
          {user.rol === "solicitante"
            ? "Últimos movimientos visibles"
            : "Resumen administrativo"}
        </h2>

        {error?<p role="alert" className="text-error mt-4">{error}</p>:!data?<Loading/>:data.summary.length===0?<p className="text-muted mt-4">Sin movimientos disponibles.</p>:<div className="mt-4 space-y-2">{data.summary.map((r,i)=><div key={i} className="flex justify-between border-b border-borde p-2"><span>{r.codigo?`${r.codigo} · ${r.estado}`:r.estado}</span><span>{r.codigo?new Date(r.created_at).toLocaleDateString('es-CR'):r.total}</span></div>)}</div>}
      </section>

      <section className="bg-white border border-borde rounded-xl p-6 mt-6">
        <div className="flex items-center gap-3">
          <ShieldCheck size={25} className="text-verde" />

          <div>
            <h3 className="font-semibold">Sesión autenticada</h3>

            <p className="text-verde text-sm mt-1">
              Permisos verificados correctamente.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mt-6">
          <div>
            <p className="text-muted text-xs">Usuario</p>

            <p className="font-medium mt-1">{user.nombre}</p>
          </div>

          <div>
            <p className="text-muted text-xs">Rol asignado</p>

            <p className="font-medium capitalize mt-1">{user.rol}</p>
          </div>

          <div>
            <p className="text-muted text-xs">Permisos asignados</p>

            <p className="font-medium mt-1">{user.permisos.length}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
