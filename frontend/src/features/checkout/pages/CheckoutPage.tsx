import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuthStore } from '~/features/auth/store';
import { useCartStore } from '~/features/cart/store/cartStore';
import type { OrderResponse } from '~/features/orders/types';
import { createOrder } from '../services';
import type { AxiosError } from 'axios';

import '../styles/checkout.css';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { items, total, clearCart } = useCartStore();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderResponse | null>(
    null,
  );

  if (items.length === 0 && !confirmedOrder) {
    navigate('/cart', { replace: true });
    return null;
  }

  const handleConfirmOrder = async () => {
    if (!user) return;
    setLoading(true);
    setError(null);

    try {
      const response = await createOrder(
        user.uuid,
        items.map((item) => ({
          productUuid: item.productUuid,
          quantity: item.quantity,
        })),
      );
      setConfirmedOrder(response.data);
      clearCart();
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message: string }>;
      setError(
        axiosError.response?.data?.message || 'Error al confirmar el pedido',
      );
    } finally {
      setLoading(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className='checkout-page'>
        <div className='order-confirmed'>
          <div className='order-confirmed__icon'>
            <CheckIcon />
          </div>
          <h1>¡Pedido realizado!</h1>
          <p className='order-confirmed__sub'>
            Tu pedido fue procesado correctamente.
          </p>

          <div className='order-confirmed__id'>
            <span className='order-confirmed__id-label'>ID de orden</span>
            <span className='order-confirmed__id-value'>
              {confirmedOrder.uuid}
            </span>
          </div>

          <div className='order-confirmed__summary'>
            {confirmedOrder.items.map((item) => (
              <div key={item.productUuid} className='order-confirmed__row'>
                <span>
                  {item.productName}
                  <span className='order-confirmed__qty'>
                    {' '}
                    x{item.quantity}
                  </span>
                </span>
                <span>${item.subtotal.toFixed(2)}</span>
              </div>
            ))}
            <div className='order-confirmed__divider' />
            <div className='order-confirmed__total'>
              <span>Total pagado</span>
              <span>Q {confirmedOrder.total.toFixed(2)}</span>
            </div>
          </div>

          <div className='order-confirmed__actions'>
            <button
              className='btn btn--primary btn--full'
              onClick={() => navigate('/orders')}
            >
              Ver mis pedidos
            </button>
            <button
              className='btn btn--ghost btn--full'
              onClick={() => navigate('/products')}
            >
              Seguir comprando
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='checkout-page'>
      <h1 className='checkout-page__title'>Confirmar pedido</h1>

      <div className='checkout-layout'>
        <div className='checkout-items'>
          <h2 className='checkout-section__title'>Tu pedido</h2>

          {items.map((item) => (
            <div key={item.productUuid} className='checkout-item'>
              <img
                src={item.imageUrl}
                alt={item.name}
                className='checkout-item__img'
                onError={(e) => (e.currentTarget.src = '/placeholder.png')}
              />
              <div className='checkout-item__info'>
                <p className='checkout-item__name'>{item.name}</p>
                <p className='checkout-item__unit'>
                  Q {item.price.toFixed(2)} × {item.quantity}
                </p>
              </div>
              <p className='checkout-item__subtotal'>
                Q {(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        <aside className='checkout-summary'>
          <h2 className='checkout-section__title'>Resumen</h2>

          <div className='checkout-summary__user'>
            <p className='checkout-summary__label'>Comprando como</p>
            <p className='checkout-summary__value'>{user?.name}</p>
            <p className='checkout-summary__email'>{user?.email}</p>
          </div>

          <div className='checkout-summary__address'>
            <p className='checkout-summary__label'>Dirección de envío</p>
            <p className='checkout-summary__email'>{user?.address}</p>
          </div>

          <div className='checkout-summary__divider' />

          <div className='checkout-summary__rows'>
            {items.map((item) => (
              <div key={item.productUuid} className='checkout-summary__row'>
                <span>
                  {item.name}
                  <span className='checkout-summary__qty'>
                    {' '}
                    x{item.quantity}
                  </span>
                </span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className='checkout-summary__divider' />

          <div className='checkout-summary__total'>
            <span>Total</span>
            <span>${total().toFixed(2)}</span>
          </div>

          {error && <p className='checkout-summary__error'>{error}</p>}

          <button
            className='btn btn--primary btn--full'
            onClick={handleConfirmOrder}
            disabled={loading}
          >
            {loading ? 'Procesando...' : 'Confirmar pedido'}
          </button>

          <button
            className='btn btn--ghost btn--full'
            onClick={() => navigate('/cart')}
            disabled={loading}
            style={{ marginTop: '0.5rem' }}
          >
            Volver al carrito
          </button>
        </aside>
      </div>
    </div>
  );
};
export default CheckoutPage;

const CheckIcon = () => (
  <svg
    width='40'
    height='40'
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='2.5'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
  >
    <polyline points='20 6 9 17 4 12' />
  </svg>
);
