import { type OrderItemRequest, type OrderResponse } from "~/features/orders/types";
import api from "~/features/shared/api/axios";

export const createOrder = (userUuid: string, items: OrderItemRequest[]) =>
  api.post<OrderResponse>(`/orders/user/${userUuid}`, { items });