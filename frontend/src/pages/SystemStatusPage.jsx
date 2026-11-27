import { useEffect, useState } from "react";

import { Monitor, Server, Database, RefreshCw } from "lucide-react";

import StatusCard from "../components/StatusCard";

import { getSystemHealth } from "../services/health.service";

import logo from "../assets/images/logo_sig_zmt.png";

export default function SystemStatusPage() {
  const [backend, setBackend] = useState("loading");
  const [database, setDatabase] = useState("loading");
  const [lastCheck, setLastCheck] = useState(null);
  const [checking, setChecking] = useState(false);

  const checkHealth = async () => {
    setChecking(true);
    setBackend("loading");
    setDatabase("loading");

    try {
      const data = await getSystemHealth();

      setBackend("connected");

      setDatabase(data.database === "CONNECTED" ? "connected" : "error");
    } catch (error) {
      if (error.response?.status === 503) {
        setBackend("connected");
        setDatabase("error");
      } else {
        setBackend("error");
        setDatabase("error");
      }
    } finally {
      setChecking(false);
      setLastCheck(new Date());
    }
  };

  useEffect(() => {
    checkHealth();
  }, []);

  return (
    <div className="min-h-screen bg-fondo">
      <header className="bg-white border-b border-borde">
        <div
          className="
                        max-w-6xl mx-auto
                        px-6 py-4
                        flex items-center justify-between
                    "
        >
          <img
            src={logo}
            alt="Logotipo de SIG-ZMT"
            className="w-52 md:w-80 object-contain"
          />

          <span className="text-muted text-sm">Versión 1.0.0</span>
        </div>
      </header>

      <section className="bg-petroleo text-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <p className="text-arena font-medium mb-4">
            SISTEMA INTEGRADO DE GESTIÓN
          </p>

          <h1
            className="
                            text-3xl md:text-5xl
                            font-bold text-white
                            mb-6
                        "
          >
            Gestión clara.
            <br />
            Trámites organizados.
          </h1>

          <p className="text-slate-200 max-w-2xl leading-relaxed">
            Plataforma web para la gestión administrativa de predios,
            expedientes y trámites de la Zona Marítimo Terrestre.
          </p>

          <p className="text-slate-300 mt-4">
            Municipalidad de Puntarenas · Proyecto académico
          </p>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div
          className="
                        flex flex-wrap
                        items-center justify-between
                        gap-4 mb-6
                    "
        >
          <div>
            <h2 className="text-2xl font-bold">Estado del sistema</h2>

            <p className="text-muted mt-1">
              Verificación de la infraestructura.
            </p>
          </div>

          <button
            onClick={checkHealth}
            disabled={checking}
            className="
                            flex items-center gap-2
                            bg-turquesa text-white
                            px-4 py-3 rounded-lg
                            hover:bg-petroleo
                            transition-colors
                        "
          >
            <RefreshCw size={18} className={checking ? "animate-spin" : ""} />
            Verificar conexión
          </button>
        </div>

        <div
          className="
                        grid grid-cols-1
                        md:grid-cols-3
                        gap-5
                    "
          aria-live="polite"
        >
          <StatusCard
            title="Frontend"
            description="React + Vite"
            icon={Monitor}
            status="connected"
          />

          <StatusCard
            title="Backend"
            description="Node.js + Express"
            icon={Server}
            status={backend}
          />

          <StatusCard
            title="Base de datos"
            description="PostgreSQL"
            icon={Database}
            status={database}
          />
        </div>

        <section
          className="
                        mt-8 p-6 bg-white
                        border border-borde
                        rounded-xl
                    "
        >
          <h3 className="font-semibold text-lg mb-2">
            Infraestructura inicial
          </h3>

          <p className="text-muted leading-relaxed">
            SIG-ZMT se encuentra en su etapa inicial de desarrollo. Las
            funcionalidades administrativas serán incorporadas progresivamente.
          </p>

          {lastCheck && (
            <p className="text-xs text-muted mt-4">
              Última verificación: {lastCheck.toLocaleString("es-CR")}
            </p>
          )}
        </section>
      </main>

      <footer className="px-6 py-6 text-center text-muted">
        SIG-ZMT · FWD Costa Rica · 2026
        <p className="text-xs mt-2">
          Entorno de demostración académica. No constituye un sistema municipal
          oficial.
        </p>
      </footer>
    </div>
  );
}
