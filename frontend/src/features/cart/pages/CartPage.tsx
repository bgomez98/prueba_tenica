import { useAuthStore } from '~/features/auth/store';
import { useCartStore } from '../store/cartStore';
import { useNavigate } from 'react-router';
import { CartItemRow } from '../components';

import '../styles/cart.css';

const CartPage = () => {
  const { token } = useAuthStore();
  const { items, clearCart, total } = useCartStore();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!token) {
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
      return;
    }
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className='cart-page cart-page--empty'>
        <CartEmptyIcon />
        <h2>Tu carrito está vacío</h2>
        <p>Agrega productos desde el catálogo para comenzar</p>
        <button
          className='btn btn--primary'
          onClick={() => navigate('/products')}
        >
          Ver productos
        </button>
      </div>
    );
  }

  return (
    <div className='cart-page'>
      <div className='cart-page__header'>
        <h1>Mi carrito</h1>
        <button className='btn btn--ghost btn--sm' onClick={clearCart}>
          Vaciar carrito
        </button>
      </div>

      <div className='cart-layout'>
        <div className='cart-items'>
          <div className='cart-items__header'>
            <span>Producto</span>
            <span>Cantidad</span>
            <span>Subtotal</span>
            <span />
          </div>

          {items.map((item) => (
            <CartItemRow key={item.productUuid} item={item} />
          ))}
        </div>

        <aside className='cart-summary'>
          <h2 className='cart-summary__title'>Resumen</h2>

          <div className='cart-summary__rows'>
            {items.map((item) => (
              <div key={item.productUuid} className='cart-summary__row'>
                <span className='cart-summary__row-name'>
                  {item.name}
                  <span className='cart-summary__row-qty'>
                    x{item.quantity}
                  </span>
                </span>
                <span>Q {(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className='cart-summary__divider' />

          <div className='cart-summary__total'>
            <span>Total</span>
            <span>Q {total().toFixed(2)}</span>
          </div>

          <button
            className='btn btn--primary btn--full'
            onClick={handleCheckout}
          >
            {token ? 'Finalizar compra' : 'Iniciar sesión para comprar'}
          </button>

          <button
            className='btn btn--ghost btn--full'
            onClick={() => navigate('/products')}
            style={{ marginTop: '0.5rem' }}
          >
            Seguir comprando
          </button>
        </aside>
      </div>
    </div>
  );
};
export default CartPage;

const CartEmptyIcon = () => (
  <svg
    width='80'
    height='80'
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='1.5'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
    style={{ color: '#d1d5db', marginBottom: '1rem' }}
  >
    <circle cx='9' cy='21' r='1' />
    <circle cx='20' cy='21' r='1' />
    <path d='M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6' />
  </svg>
);
