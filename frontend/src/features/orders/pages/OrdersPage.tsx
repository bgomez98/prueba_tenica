import { useAuthStore } from '~/features/auth/store';
import type { OrderResponse } from '../types';
import { useEffect, useState } from 'react';
import { getUserOrders } from '../services/order.service';
import OrderCard from '../components/OrderCard';
import { useNavigate } from 'react-router';

import '../styles/orders.css';

const OrdersPage = () => {
  const { user } = useAuthStore();
  const [orders, setOrders] = useState<OrderResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    getUserOrders(user.uuid)
      .then((response) => setOrders(response.data))
      .catch(() => setError('Error al cargar tus pedidos.'))
      .finally(() => setLoading(false));
  }, [user]);

  const retry = () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    getUserOrders(user.uuid)
      .then((response) => setOrders(response.data))
      .catch(() => setError('Error al cargar tus pedidos.'))
      .finally(() => setLoading(false));
  };

  if (loading) {
    return (
      <div className='orders-page__state'>
        <div className='spinner' />
        <p>Cargando tus pedidos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className='orders-page__state'>
        <p className='text-error'>{error}</p>
        <button onClick={retry} className='btn btn--ghost'>
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className='orders-page'>
      <h1 className='orders-page__title'>Mis pedidos</h1>
      {orders.length === 0 ? (
        <div className='orders-page__empty'>
          <BoxIcon />
          <p>No has realizado ningún pedido aún.</p>
          <button
            onClick={() => navigate('/products')}
            className='btn btn--primary'
          >
            Ver productos
          </button>
        </div>
      ) : (
        <div className='orders-list'>
          {orders.map((order) => (
            <OrderCard key={order.uuid} order={order} />
          ))}
        </div>
      )}
    </div>
  );
};
export default OrdersPage;

const BoxIcon = () => (
  <svg
    width='64'
    height='64'
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='1.5'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
    style={{ color: '#d1d5db', marginBottom: '0.5rem' }}
  >
    <path d='M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z' />
    <polyline points='3.27 6.96 12 12.01 20.73 6.96' />
    <line x1='12' y1='22.08' x2='12' y2='12' />
  </svg>
);
