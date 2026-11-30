import { CheckCircle2, XCircle, LoaderCircle } from "lucide-react";

export default function StatusCard({ title, description, icon: Icon, status }) {
  return (
    <article
      className="
                bg-white
                border border-borde
                rounded-xl
                p-6
                shadow-sm
            "
    >
      <div
        className="
                    w-12 h-12
                    flex items-center justify-center
                    rounded-lg
                    bg-fondo
                    text-turquesa
                    mb-4
                "
      >
        <Icon size={25} />
      </div>

      <h3 className="text-lg font-semibold mb-1">{title}</h3>

      <p className="text-muted mb-4">{description}</p>

      {status === "loading" && (
        <div className="flex items-center gap-2 text-muted">
          <LoaderCircle size={18} className="animate-spin" />
          Verificando conexión...
        </div>
      )}

      {status === "connected" && (
        <div className="flex items-center gap-2 text-verde">
          <CheckCircle2 size={18} />
          Operativo
        </div>
      )}

      {status === "error" && (
        <div className="flex items-center gap-2 text-error">
          <XCircle size={18} />
          No disponible
        </div>
      )}
    </article>
  );
}
