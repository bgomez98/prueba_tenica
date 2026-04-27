import type { ProductResponse } from '~/features/products/types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: ProductResponse[];
}

const ProductGrid = ({ products }: ProductGridProps) => {
  return (
    <div className="products-grid">
      {products.map(p => (
        <ProductCard key={p.uuid} product={p} />
      ))}
    </div>
  );
};

export default ProductGrid;
