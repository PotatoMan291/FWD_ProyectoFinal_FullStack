import { notifyRegistration } from "../../components/ui/Feedback";
import { useEffect, useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import AuthLayout from "../../components/auth/AuthLayout";
import PolicyDialog from "../../components/ui/PolicyDialog";

import PasswordInput from "../../components/auth/PasswordInput";

import {
  registerRequest,
  getPoliciesRequest,
} from "../../services/auth.service";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    password: "",
    confirmPassword: "",
  });

  const [policies, setPolicies] = useState([]);
  const [accepted, setAccepted] = useState([]);
  const [enabled, setEnabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);
  const [error, setError] = useState("");
  const [activePolicy, setActivePolicy] = useState(null);

  useEffect(() => {
    getPoliciesRequest()
      .then((result) => {
        const currentPolicies = Array.isArray(result?.data) ? result.data : [];
        setPolicies(currentPolicies);
        setEnabled(result?.enabled === true && currentPolicies.length === 2);
      })
      .catch(() => {
        setError("No fue posible consultar las condiciones de registro.");
      })
      .finally(() => {
        setInitializing(false);
      });
  }, []);

  const updateField = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    if (!enabled || accepted.length !== policies.length) {
      setError("Debe aceptar las políticas vigentes");
      return;
    }

    setLoading(true);

    try {
      await registerRequest({
        nombre: form.nombre,
        correo: form.correo,
        password: form.password,
        politicas_aceptadas: accepted,
      });

      await notifyRegistration();
      navigate("/login", { replace: true });
    } catch (error) {
      setError(
        error.response?.data?.message || "No fue posible crear la cuenta",
      );
    } finally {
      setLoading(false);
    }
  };

  const openPolicies = () => {
    if (policies.length > 0) {
      setActivePolicy(policies[0]);
      return;
    }
    navigate("/politicas");
  };

  return (
    <AuthLayout>
      <p className="text-turquesa text-xs tracking-widest font-semibold mb-4">
        PORTAL DEL SOLICITANTE
      </p>

      <h2 className="text-3xl font-bold">Crea tu cuenta</h2>

      <p className="text-muted mt-3 mb-7">
        Regístrate para consultar tus expedientes autorizados.
      </p>

      <div className="bg-fondo rounded-lg p-3 mb-5 text-xs text-muted">
        Entorno académico. Utiliza exclusivamente datos ficticios.
      </div>

      {error && (
        <p role="alert" className="bg-red-50 text-error rounded-lg p-3 mb-4">
          {error}
        </p>
      )}

      {initializing ? (
        <p>Consultando condiciones de registro...</p>
      ) : !enabled ? (
        <p className="text-muted">
          El registro público está deshabilitado en este entorno. El
          administrador debe habilitar ENABLE_PUBLIC_REGISTRATION=true en las
          variables de entorno del backend y reiniciar el servicio.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="nombre" className="block font-medium mb-2">
              Nombre completo
            </label>
            <input
              id="nombre"
              name="nombre"
              value={form.nombre}
              onChange={updateField}
              required
              minLength={3}
              maxLength={150}
              className="w-full border border-borde rounded-lg p-3 bg-white text-slate-900 placeholder:text-slate-400"
            />
          </div>

          <div>
            <label htmlFor="correo" className="block font-medium mb-2">
              Correo electrónico
            </label>
            <input
              id="correo"
              name="correo"
              type="email"
              required
              value={form.correo}
              onChange={updateField}
              className="w-full border border-borde rounded-lg p-3 bg-white text-slate-900 placeholder:text-slate-400"
            />
          </div>

          <div>
            <label htmlFor="password" className="block font-medium mb-2">
              Contraseña
            </label>
            <PasswordInput
              value={form.password}
              minLength={12}
              autoComplete="new-password"
              onChange={(event) =>
                setForm({ ...form, password: event.target.value })
              }
            />
            <p className="text-xs text-muted mt-2">Mínimo 12 caracteres.</p>
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block font-medium mb-2">
              Confirmar contraseña
            </label>
            <PasswordInput
              id="confirmPassword"
              value={form.confirmPassword}
              minLength={12}
              autoComplete="new-password"
              onChange={(event) =>
                setForm({ ...form, confirmPassword: event.target.value })
              }
            />
          </div>

          {policies.map((policy) => (
            <div key={policy.id} className="border border-borde rounded-lg p-3">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium text-sm">{policy.titulo}</span>
                <button
                  type="button"
                  className="text-turquesa underline text-sm"
                  onClick={() => setActivePolicy(policy)}
                >
                  Leer documento completo
                </button>
              </div>

              <label className="flex gap-2 items-center text-xs">
                <input
                  type="checkbox"
                  required
                  checked={accepted.includes(policy.id)}
                  onChange={(event) => {
                    setAccepted((previous) =>
                      event.target.checked
                        ? [...previous, policy.id]
                        : previous.filter((id) => id !== policy.id),
                    );
                  }}
                />
                He leído y acepto expresamente la versión {policy.version}
              </label>
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-turquesa hover:bg-petroleo text-white rounded-lg py-3 font-semibold"
          >
            {loading ? "Creando cuenta..." : "Crear cuenta"}
          </button>
        </form>
      )}

      <Link to="/login" className="block text-center mt-6 text-turquesa">
        Volver al inicio de sesión
      </Link>
      <button
        type="button"
        onClick={openPolicies}
        className="block mx-auto mt-4 text-turquesa underline text-sm"
      >
        Política de privacidad y términos de uso
      </button>

      {activePolicy && (
        <PolicyDialog
          policy={activePolicy}
          onClose={() => setActivePolicy(null)}
        />
      )}
    </AuthLayout>
  );
}
