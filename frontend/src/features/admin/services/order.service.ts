import type { OrderResponse } from "~/features/orders/types";
import api from "~/features/shared/api/axios";
import type { OrderStatus } from "~/features/shared/types";

export const listOrders = () => api.get<OrderResponse[]>("/orders");

export const getOrder = (orderUuid: string) => 
  api.get<OrderResponse>(`/orders/${orderUuid}`);

export const updateOrderStatus = (uuid: string, status: OrderStatus) =>
  api.put(`/orders/${uuid}/status`, { status });