import type { FC } from 'react';
import './ProductList.css';

interface ProductListProps {}

const ProductList: FC<ProductListProps> = () => (
  <div className="ProductList" data-testid="ProductList">
    ProductList Component
  </div>
);

export default ProductList;
