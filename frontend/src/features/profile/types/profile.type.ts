import type { Role } from "~/features/shared/types";

export interface UserResponse {
  uuid:     string;
  email:    string;
  name:     string;
  lastname: string;
  address:  string;
  birthdate: Date;
  phone:    string;
  role:     Role;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserRequest {
  name:     string;
  lastname: string;
  email:    string;
  password: string;
  address:  string;
  birthdate: Date;
  phone:    string;
  role?:     Role;
}