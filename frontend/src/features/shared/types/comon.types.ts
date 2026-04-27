export type Role = 'ADMIN' | 'USER';
export type OrderStatus = 'PENDING' | 'COMPLETED' | 'CANCELLED';

export interface ApiError {
  status: number;
  message: string;
  timestamp: string;
}