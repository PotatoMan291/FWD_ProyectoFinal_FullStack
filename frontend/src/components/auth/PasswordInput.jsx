import { useState } from "react";

import { Eye, EyeOff } from "lucide-react";

export default function PasswordInput({
  id = "password",
  value,
  onChange,
  autoComplete = "current-password",
  minLength,
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        id={id}
        type={visible ? "text" : "password"}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        minLength={minLength}
        required
        className="w-full border border-borde rounded-lg px-4 py-3 pr-12 bg-white"
        placeholder="Ingresa tu contraseña"
      />

      <button
        type="button"
        onClick={() => setVisible(!visible)}
        aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-muted"
      >
        {visible ? <EyeOff size={19} /> : <Eye size={19} />}
      </button>
    </div>
  );
}
