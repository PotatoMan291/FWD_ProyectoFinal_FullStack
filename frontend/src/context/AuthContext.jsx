import { createContext, useEffect, useState } from "react";

import {
  loginRequest,
  getCurrentUser,
  logoutRequest,
} from "../services/auth.service";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      const token = sessionStorage.getItem("sig-zmt-token");

      try {
        if (token) {
          const currentUser = await getCurrentUser();

          setUser(currentUser);
        }
      } catch {
        sessionStorage.removeItem("sig-zmt-token");

        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    const expireSession = () => {
      setUser(null);
    };

    window.addEventListener("sig-zmt-session-expired", expireSession);

    restoreSession();

    return () => {
      window.removeEventListener("sig-zmt-session-expired", expireSession);
    };
  }, []);

  const login = async (credentials) => {
    const data = await loginRequest(credentials);

    sessionStorage.setItem("sig-zmt-token", data.token);

    setUser(data.usuario);

    return data.usuario;
  };

  const logout = async () => {
    try {
      await logoutRequest();

      return true;
    } catch {
      return false;
    } finally {
      sessionStorage.removeItem("sig-zmt-token");

      setUser(null);
    }
  };

  const hasPermission = (permission) => {
    return user?.permisos?.includes(permission) || false;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        hasPermission,
        isAuthenticated: Boolean(user),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
