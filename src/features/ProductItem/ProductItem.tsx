import type { FC } from "react";
import { useNavigate } from "react-router";
import "./ProductItem.css";

import * as Core from "@/core"

interface ProductItemProps {
  item: Core.Products.ProductDTO;
  selected?: boolean;
  onSelect?: (product: Core.Products.ProductDTO) => void;
}

const ProductItem: FC<ProductItemProps> = ({ item, selected = false, onSelect }) => {

  const navigate = useNavigate();

  return (
    <article onClick={() => onSelect?.(item)} className="ProductItem card shadow-sm mb-2" data-testid="ProductItem">
      <div className="card-body d-flex align-items-center gap-3">
        <input className="form-check-input flex-shrink-0 mt-0" type="checkbox" defaultChecked={false} checked={selected} />
        <img src={item.thumbnail} alt={item.title} width={80} height={80} className="rounded border bg-body-tertiary object-fit-cover flex-shrink-0" />
        <div className="flex-grow-1">
          <h2 className="h6 mb-1">{item.title}</h2>
          <small className="text-body-secondary">
            Note {item.rating} sur 5, {item.stock} en stock
          </small>
          <p>
            <button className="btn btn-link p-0" onClick={() => navigate(`/product/${item.id}`)}>View Details</button>
          </p>
        </div>
        <span className="fs-5 fw-semibold text-primary text-nowrap">{item.price}</span>
      </div>
    </article>
  );
};

export default ProductItem;
