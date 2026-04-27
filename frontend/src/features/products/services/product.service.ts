import api from "~/features/shared/api/axios";
import type { ProductResponse } from "../types";

export const getProducts = async () => api.get<ProductResponse[]>("/products");

export const getProduct = (uuid: string) => api.get<ProductResponse>(`/products/${uuid}`);
