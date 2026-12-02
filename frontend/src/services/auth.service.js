import api from "./api";

export const loginRequest = async (credentials) => {
  const response = await api.post("/auth/login", credentials);

  return response.data.data;
};

export const getCurrentUser = async () => {
  const response = await api.get("/auth/me");

  return response.data.data;
};

export const logoutRequest = async () => {
  const response = await api.post("/auth/logout");

  return response.data;
};

export const registerRequest = async (data) => {
  const response = await api.post("/auth/register", data);

  return response.data;
};

export const getPoliciesRequest = async () => {
  const response = await api.get("/auth/policies");

  return response.data;
};
