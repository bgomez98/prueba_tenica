import type { OrderStatus } from "~/features/shared/types";

export interface OrderItemRequest {
  productUuid: string
  quantity: number
}

export interface OrderItemResponse {
  productUuid: string;
  productName: string;
  quantity:    number;
  unitPrice:   number;
  subtotal:    number;
}

export interface OrderRequest {
  items: OrderItemRequest[];
}

export interface OrderResponse {
  uuid:      string;
  userUuid:  string;
  status:    OrderStatus;
  total:     number;
  items:     OrderItemResponse[];
  createdAt: Date;
}