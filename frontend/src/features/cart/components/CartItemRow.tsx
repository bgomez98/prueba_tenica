import type { FC } from 'react';
import type { CartItem } from '../types';
import { useCartStore } from '../store/cartStore';

interface Props {
  item: CartItem;
}

const CartItemRow: FC<Props> = ({ item }) => {
  const { updateQuantity, removeItem } = useCartStore();

  return (
    <div className='cart-item'>
      <img
        src={item.imageUrl}
        alt={item.name}
        className='cart-item__image'
        onError={(e) => (e.currentTarget.src = '/placeholder.png')}
      />

      <div className='cart-item__info'>
        <p className='cart-item__name'>{item.name}</p>
        <p className='cart-item__price'>${item.price.toFixed(2)}</p>
      </div>

      <div className='cart-item__controls'>
        <button
          className='qty-btn'
          onClick={() => updateQuantity(item.productUuid, item.quantity - 1)}
          aria-label='Reducir cantidad'
        >
          −
        </button>
        <span className='qty-value'>{item.quantity}</span>
        <button
          className='qty-btn'
          onClick={() => updateQuantity(item.productUuid, item.quantity + 1)}
          aria-label='Aumentar cantidad'
        >
          +
        </button>
      </div>

      <p className='cart-item__subtotal'>
        Q {(item.price * item.quantity).toFixed(2)}
      </p>

      <button
        className='cart-item__remove'
        onClick={() => removeItem(item.productUuid)}
        aria-label='Eliminar producto'
      >
        <TrashIcon />
      </button>
    </div>
  );
};
export default CartItemRow;

const TrashIcon = () => (
  <svg
    width='18'
    height='18'
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='2'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
  >
    <polyline points='3 6 5 6 21 6' />
    <path d='M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6' />
    <path d='M10 11v6M14 11v6' />
    <path d='M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2' />
  </svg>
);
