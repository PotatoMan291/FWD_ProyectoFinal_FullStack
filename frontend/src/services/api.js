import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  timeout: 60000,
  withCredentials: true,
  headers: { "X-SIG-CSRF": "1" },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestUrl = String(error.config?.url || "").split("?")[0];
    // /auth/me is called on initial page load to restore a session. A 401 here
    // simply means the visitor is not logged in; it is not an expired session.
    if (status === 401 && requestUrl !== "/auth/me" && requestUrl !== "auth/me") {
      window.dispatchEvent(new Event("sig-zmt-session-expired"));
    }
    return Promise.reject(error);
  },
);

export default api;
