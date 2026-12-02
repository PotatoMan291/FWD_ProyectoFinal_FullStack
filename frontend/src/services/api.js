import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",

  timeout: 60000,

  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("sig-zmt-token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (
      error.response?.status === 401 &&
      sessionStorage.getItem("sig-zmt-token")
    ) {
      sessionStorage.removeItem("sig-zmt-token");

      window.dispatchEvent(new Event("sig-zmt-session-expired"));
    }

    return Promise.reject(error);
  },
);

export default api;
