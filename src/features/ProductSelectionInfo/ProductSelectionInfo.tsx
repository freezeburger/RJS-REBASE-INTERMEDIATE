import type { FC } from 'react';
import './ProductSelectionInfo.css';

interface ProductSelectionInfoProps {}

const ProductSelectionInfo: FC<ProductSelectionInfoProps> = () => (
  <div className="ProductSelectionInfo" data-testid="ProductSelectionInfo">
    ProductSelectionInfo Component
  </div>
);

export default ProductSelectionInfo;
