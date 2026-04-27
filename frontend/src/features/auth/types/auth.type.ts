import type { Role } from "~/features/shared/types";

export interface AuthUser {
  uuid:     string;
  email:    string;
  name:     string;
  lastname: string;
  address:  string;
  birthdate: Date;
  phone:    string;
  role:     Role;
}

export interface AuthResponse {
  token:    string;
  uuid:     string;
  email:    string;
  name:     string;
  lastname: string;
  address:  string;
  birthdate: Date;
  phone:    string;
  role:     Role;
}

export interface LoginRequest {
  email:    string;
  password: string;
}

export interface RegisterRequest {
  name:     string;
  lastname: string;
  email:    string;
  password: string;
  address:  string;
  birthdate: Date;
  phone:    string;
  role?:     Role;
}