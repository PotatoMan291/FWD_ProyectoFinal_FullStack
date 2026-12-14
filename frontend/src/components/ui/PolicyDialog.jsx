import { useEffect, useRef } from "react";
import { X } from "lucide-react";

/**
 * Modal de lectura de políticas.
 * Se implementa como un overlay React para evitar depender del soporte
 * o de estilos globales del elemento HTML <dialog>.
 */
export default function PolicyDialog({ policy, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!policy) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose?.();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [policy, onClose]);

  if (!policy) return null;

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/60 p-3 sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="policy-dialog-title"
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-borde bg-white text-slate-900 shadow-2xl"
      >
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-borde p-5">
          <div className="min-w-0">
            <h2 id="policy-dialog-title" className="text-xl font-bold">
              {policy.titulo || "Documento institucional"}
            </h2>
            {policy.version && (
              <p className="mt-1 text-sm text-slate-500">
                Versión {policy.version}
              </p>
            )}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar política"
            className="shrink-0 rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-turquesa"
          >
            <X size={20} />
          </button>
        </header>

        <div className="min-h-0 overflow-y-auto p-5">
          <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-700">
            {policy.contenido || "El contenido de este documento no está disponible."}
          </p>
        </div>

        <footer className="flex shrink-0 justify-end border-t border-borde p-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-turquesa px-5 py-2 font-semibold text-white transition-colors hover:bg-petroleo focus:outline-none focus:ring-2 focus:ring-turquesa focus:ring-offset-2"
          >
            Cerrar
          </button>
        </footer>
      </section>
    </div>
  );
}
