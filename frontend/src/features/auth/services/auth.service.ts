import api from "~/features/shared/api/axios";
import type { AuthResponse, LoginRequest, RegisterRequest } from "../types";

export const login = async (data: LoginRequest) => api.post<AuthResponse>("/auth/login", data);
export const registerUser = async (data: RegisterRequest) => api.post<AuthResponse>("/auth/register", data);