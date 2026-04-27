import type { FC } from 'react';
import type { ProductResponse } from '~/features/products/types';
import { useCartStore } from '~/features/cart/store/cartStore';

interface Props {
  product: ProductResponse;
}

const ProductCard: FC<Props> = ({ product }) => {
  const addItem = useCartStore((state) => state.addItem);
  const outOfStock = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 5;

  const stockClass =
    outOfStock
      ? 'product-card__stock--out'
      : lowStock
        ? 'product-card__stock--low'
        : 'product-card__stock--ok';

  const stockText =
    product.stock === 0
      ? 'Sin stock'
      : product.stock <= 5
        ? 'Pocas unidades'
        : `${product.stock} disponibles`;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (outOfStock) return;
    addItem({
      productUuid: product.uuid,
      name: product.name,
      price: product.price,
      imageUrl: product.urlImage,
    });
  };

  return (
    <article
      className='product-card'
      onClick={() => {}}
      role='button'
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && {}}
    >
      <div className='product-card__img-wrap'>
        <img
          src={product.urlImage}
          alt={product.name}
          className='product-card__image'
          onError={(e) => (e.currentTarget.src = '/placeholder.png')}
        />
        {outOfStock && <div className='product-card__badge'>Sin stock</div>}
      </div>
      <div className='product-card__body'>
        <h3 className='product-card__name'>{product.name}</h3>
        <p className='product-card__desc'>{product.description}</p>
        <p className={`product-card__stock ${stockClass}`}>{stockText}</p>
        <div className='product-card__footer'>
          <span className='product-card__price'>
            Q {product.price.toFixed(2)}
          </span>
          <button
            className='btn btn--primary btn--sm'
            onClick={handleAddToCart}
            disabled={outOfStock}
          >
            {outOfStock ? 'Agotado' : 'Agregar'}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
