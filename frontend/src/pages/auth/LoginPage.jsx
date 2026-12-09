import {notifyLogin} from "../../components/ui/Feedback";
import { useState } from "react";

import { Link, Navigate, useNavigate } from "react-router-dom";

import { ArrowRight, AlertCircle, LoaderCircle } from "lucide-react";

import AuthLayout from "../../components/auth/AuthLayout";

import PasswordInput from "../../components/auth/PasswordInput";

import useAuth from "../../hooks/useAuth";

export default function LoginPage() {
  const { login, user, loading: sessionLoading } = useAuth();

  const navigate = useNavigate();

  const [form, setForm] = useState({
    correo: "",
    password: "",
  });

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);

    setError("");

    try {
      await login(form);
      void notifyLogin();

      navigate("/dashboard", {
        replace: true,
      });
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "No fue posible conectar con el sistema.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (sessionLoading) {
    return (
      <div className="min-h-screen grid place-items-center">
        Verificando sesión...
      </div>
    );
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <AuthLayout>
      <p className="text-turquesa text-xs font-semibold tracking-widest mb-4">
        OFICINA DE ZONA MARÍTIMO TERRESTRE
      </p>

      <h2 className="text-3xl font-bold mb-3">Te damos la bienvenida</h2>

      <p className="text-muted mb-8">
        Ingresa para consultar y gestionar tus trámites.
      </p>

      {error && (
        <div
          role="alert"
          className="flex gap-3 items-center bg-red-50 text-error border border-red-200 rounded-lg p-4 mb-5"
        >
          <AlertCircle size={20} />

          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="correo" className="block font-medium mb-2">
            Correo electrónico
          </label>

          <input
            id="correo"
            type="email"
            autoComplete="username"
            required
            value={form.correo}
            onChange={(event) =>
              setForm({
                ...form,
                correo: event.target.value,
              })
            }
            placeholder="correo@ejemplo.cr"
            className="w-full border border-borde rounded-lg px-4 py-3"
          />
        </div>

        <div>
          <label htmlFor="password" className="block font-medium mb-2">
            Contraseña
          </label>

          <PasswordInput
            value={form.password}
            onChange={(event) =>
              setForm({
                ...form,
                password: event.target.value,
              })
            }
          />
        </div>

        <p className="text-right text-xs text-muted">
          Recuperación de contraseña: próximamente disponible.
        </p>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-turquesa hover:bg-petroleo text-white rounded-lg py-3 font-semibold flex justify-center items-center gap-3 transition-colors"
        >
          {loading ? (
            <>
              <LoaderCircle size={19} className="animate-spin" />
              Iniciando sesión...
            </>
          ) : (
            <>
              Iniciar sesión
              <ArrowRight size={19} />
            </>
          )}
        </button>
      </form>

      <p className="text-center mt-7 text-muted">
        ¿Es tu primera visita?{" "}
        <Link to="/register" className="text-turquesa font-semibold">
          Crear cuenta de solicitante
        </Link>
      </p>

      <Link to="/estado" className="block text-center mt-6 text-xs text-muted">
        Consultar estado del sistema
      </Link>
    <Link to="/recuperar" className="block text-center mt-4 text-turquesa underline text-sm">¿Olvidaste tu contraseña?</Link>
    <Link to="/politicas" className="block text-center mt-4 text-turquesa underline text-sm">Política de privacidad y términos de uso</Link>
    </AuthLayout>
  );
}
