import axios, { AxiosError, type AxiosResponse } from "axios";
import { useAuthStore } from "~/features/auth/store/authStore";
import type { ApiError } from "../types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const { token, logout } = useAuthStore.getState();
  if (!token) return config;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    if (payload.exp && payload.exp * 1000 < Date.now()) {
      logout();
      window.location.href = "/login";
      return Promise.reject(new Error("Token expirado"));
    }
  } catch {
    logout();
    window.location.href = "/login";
    return Promise.reject(new Error("Token inválido"));
  }

  config.headers["Authorization"] = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError<ApiError>) => {
    // Only auto-logout when the server confirms the token itself is invalid.
    // A 401 caused by a backend bug or missing permission reaches the
    // component's catch block so it can show the user a proper error message.
    const message = error.response?.data?.message?.toLowerCase() ?? "";
    const isTokenInvalid =
      error.response?.status === 401 &&
      (message.includes("token") ||
        message.includes("jwt") ||
        message.includes("expired"));

    if (isTokenInvalid) {
      useAuthStore.getState().logout();
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default api;
