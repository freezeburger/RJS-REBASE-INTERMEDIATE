import { useId, type FC } from 'react';
import './ProductFilter.css';

import * as Core from "@/core"

interface ProductFilterProps {
  /**
   * Extrait des données de la liste des produit
   */
  categories?: Array<Core.Products.ProductDTO["category"]>;
  /**
   * Fonction appelée lors du changement de catégorie
   * @param categorie La catégorie sélectionnée
   * @returns void
   */
  onChangeCategory?: (categorie: string) => void;
  onChangeText?: (search: string) => void;

}

const ProductFilter: FC<ProductFilterProps> = ({ categories = [], onChangeCategory = () => {}, onChangeText = () => {} }) => {

  const htmlId = useId();

  return (
    <div className="ProductFilter card shadow-sm" data-testid="ProductFilter">
      <div className="card-header fw-semibold">Filtres</div>

      <div className="card-body">
        <div className="mb-3">
          <label htmlFor={htmlId} className="form-label">Selectionner produit</label>
          <input className="form-control" type="text" onChange={e => onChangeText(e.target.value)} id={htmlId} placeholder='Rechercher un produit' />
        </div>

        <select className="form-select" aria-label="Catégorie" onChange={e => onChangeCategory(e.target.value)}>
          <option value="">Choisisez une categorie</option>
          {
            categories.map(categorie => (
              <option value={categorie} key={categorie}>{categorie}</option>
            ))
          }
        </select>
      </div>

    </div>
  )
};

export default ProductFilter;