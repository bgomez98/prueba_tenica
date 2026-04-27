import api from "~/features/shared/api/axios";
import type { UserRequest, UserResponse } from "../types";

export const getUser = (uuid: string) => api.get<UserResponse>(`/users/${uuid}`);

export const updateUser = (uuid: string, data: Partial<UserRequest>) => api.put(`/users/${uuid}`, data);

export const deleteUser = (uuid: string) => api.delete(`/users/${uuid}`);