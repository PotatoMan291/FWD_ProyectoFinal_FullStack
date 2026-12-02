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
      ["Documentos pendientes", ClipboardList],
      ["Próximos a vencer", Clock],
    ],
  },

  jefatura: {
    title: "Panorama de gestión",

    description: "Indicadores para dar seguimiento al trabajo de la oficina.",

    cards: [
      ["Trámites del periodo", FileText],
      ["Tiempo promedio", Clock],
      ["Expedientes pendientes", FolderOpen],
      ["Registros censales", ClipboardList],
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
        {config.cards.map(([title, Icon]) => (
          <article
            key={title}
            className="bg-white rounded-xl border border-borde p-5"
          >
            <div className="flex justify-between items-start gap-3">
              <p className="text-muted text-sm">{title}</p>

              <Icon size={21} className="text-turquesa" />
            </div>

            <p className="text-3xl font-heading font-bold text-petroleo mt-4">
              —
            </p>

            <p className="text-xs text-muted mt-3">Pendiente de integración</p>
          </article>
        ))}
      </div>

      <section className="bg-white border border-borde rounded-xl p-6 mt-6">
        <h2 className="text-xl font-semibold">
          {user.rol === "solicitante"
            ? "Últimos movimientos visibles"
            : "Resumen administrativo"}
        </h2>

        <div className="bg-fondo rounded-lg p-8 text-center mt-5">
          <FolderOpen size={35} className="text-muted mx-auto mb-3" />

          <p className="font-medium">Información pendiente de integración</p>

          <p className="text-muted text-sm mt-2">
            Los registros estarán disponibles cuando se incorporen los módulos
            correspondientes.
          </p>
        </div>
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
