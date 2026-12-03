import Accessibility from "../ui/Accessibility";
import { ShieldCheck } from "lucide-react";

import logo from "../../assets/images/logo_sig_zmt.png";

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[45%_55%]">
      <aside className="relative overflow-hidden sig-auth-brand p-8 lg:p-14 flex flex-col justify-between">
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full border-[40px] border-current/5 pointer-events-none" />

        <div>
          <div className="w-fit max-w-full">
            <img src={logo} alt="SIG-ZMT" className="sig-auth-logo w-80 max-w-full object-contain" />
          </div>

          <p className="text-turquesa text-xs tracking-widest font-semibold mt-6">
            MUNICIPALIDAD DE PUNTARENAS
          </p>
        </div>

        <div className="relative py-12 lg:py-20">
          <h1 className="font-bold text-3xl lg:text-5xl leading-tight">
            Gestión clara.
            <br />
            Trámites organizados.
          </h1>

          <p className="text-muted text-lg mt-6 max-w-md">
            Sistema Integrado de Gestión de la Zona Marítimo Terrestre.
          </p>

          <div className="hidden lg:block mt-8 pt-8 border-t border-borde">
            <p className="text-muted">Información centralizada.</p>

            <p className="text-muted mt-2">
              Seguimiento administrativo responsable.
            </p>
          </div>
        </div>

        <p className="text-muted text-xs">
          Prototipo académico · Datos ficticios
        </p>
      </aside>

      <main className="bg-fondo px-6 py-10 lg:px-16 flex flex-col items-center justify-center">
        <div className="w-full max-w-md">
          <div className="flex justify-end mb-6"><Accessibility /></div>
          {children}

          <div className="mt-10 pt-5 border-t border-borde text-muted flex justify-center items-center gap-2 text-xs">
            <ShieldCheck size={17} />
            Acceso para usuarios autorizados
          </div>
        </div>
      </main>
    </div>
  );
}
