import { useState, useEffect } from 'react';
import type { ProductResponse } from '~/features/products/types';
import { getProducts } from '~/features/products/services';
import {
  LoadingState,
  ErrorState,
  EmptyState,
  ProductGrid,
} from '~/features/products/components';

import '../styles/products.css';

const ProductsPage = () => {
  const [products, setProducts] = useState<ProductResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const retry = () => {
    setLoading(true);
    setError(null);
    getProducts()
      .then(response => setProducts(response.data))
      .catch(() => setError('Error al cargar los productos.'))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    getProducts()
      .then(response => setProducts(response.data))
      .catch(() => setError('Error al cargar los productos.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className='products-page'>
      <header className='products-page__header'>
        <h1 className='products-page__title'>Catálogo de productos</h1>
        {!loading && !error && (
          <span className='products-page__count'>
            {products.length} producto{products.length !== 1 ? 's' : ''}
          </span>
        )}
      </header>
      {loading && (
        <div className='products-page__states'>
          <LoadingState />
        </div>
      )}
      {!loading && error && (
        <div className='products-page__states'>
          <ErrorState message={error} onRetry={retry} />
        </div>
      )}
      {!loading && !error && products.length === 0 && (
        <div className='products-page__states'>
          <EmptyState />
        </div>
      )}
      {!loading && !error && products.length > 0 && (
        <ProductGrid products={products} />
      )}
    </section>
  );
};

export default ProductsPage;
