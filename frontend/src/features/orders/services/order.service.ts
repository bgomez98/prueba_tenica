import api from "~/features/shared/api/axios";
import type { OrderResponse } from "../types";

export const getUserOrders = (userUuid: string) => 
  api.get<OrderResponse[]>(`/orders/user/${userUuid}`);

export const getOrder = (orderUuid: string) =>
  api.get<OrderResponse>(`/orders/${orderUuid}`);