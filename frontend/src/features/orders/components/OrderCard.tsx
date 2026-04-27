import type { OrderStatus } from '~/features/shared/types';
import type { OrderResponse } from '../types';
import { useState, type FC } from 'react';
import { dateFormat } from '~/features/shared/utils';

interface Props {
  order: OrderResponse;
}

const STATUS_LABEL: Record<OrderStatus, string> = {
  PENDING: 'Pendiente',
  CANCELLED: 'Cancelado',
  COMPLETED: 'Completado',
};

const STATUS_CLASS: Record<OrderStatus, string> = {
  PENDING: 'badge--pending',
  CANCELLED: 'badge--cancelled',
  COMPLETED: 'badge--confirmed',
};

const OrderCard: FC<Props> = ({ order }) => {
  const [expanded, setExpanded] = useState(false);

  const date = dateFormat(order.createdAt);

  return (
    <article className='order-card'>
      <div
        className='order-card__header'
        onClick={() => setExpanded((prev) => !prev)}
        role='button'
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && setExpanded((prev) => !prev)}
        aria-expanded={expanded}
      >
        <div className='order-card__meta'>
          <span className='order-card__id'>
            #{order.uuid.slice(0, 8).toUpperCase()}
          </span>
          <span className='order-card__date'>{date}</span>
        </div>

        <div className='order-card__right'>
          <span className={`badge ${STATUS_CLASS[order.status]}`}>
            {STATUS_LABEL[order.status]}
          </span>
          <span className='order-card__total'>Q {order.total.toFixed(2)}</span>
          <ChevronIcon expanded={expanded} />
        </div>
      </div>

      {expanded && (
        <div className='order-card__body'>
          <div className='order-card__uuid'>
            <span className='order-card__uuid-label'>ID completo</span>
            <span className='order-card__uuid-value'>{order.uuid}</span>
          </div>

          <div className='order-card__items'>
            {order.items.map((item) => (
              <div key={item.productUuid} className='order-card__item'>
                <div className='order-card__item-info'>
                  <span className='order-card__item-name'>
                    {item.productName}
                  </span>
                  <span className='order-card__item-qty'>
                    x{item.quantity} · Q {item.unitPrice.toFixed(2)} c/u
                  </span>
                </div>
                <span className='order-card__item-subtotal'>
                  ${item.subtotal.toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className='order-card__footer'>
            <span>Total</span>
            <span className='order-card__footer-total'>
              Q {order.total.toFixed(2)}
            </span>
          </div>
        </div>
      )}
    </article>
  );
};
export default OrderCard;

const ChevronIcon: FC<{ expanded: boolean }> = ({ expanded }) => (
  <svg
    width='16'
    height='16'
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='2.5'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
    style={{
      transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
      transition: 'transform 0.2s',
      color: '#9ca3af',
      flexShrink: 0,
    }}
  >
    <polyline points='6 9 12 15 18 9' />
  </svg>
);
