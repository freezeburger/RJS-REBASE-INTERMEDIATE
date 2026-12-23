

import { useState, useEffect } from "react"
import type { FC } from "react"

/**
 * Application Imports
 */
import ProductFilter from "@/features/ProductFilter/ProductFilter"
import ProductItem from "@/features/ProductItem/ProductItem"
import * as Core from "@/core"


/**
 * 
 * Custom hook to fetch products from the API with optional preloading
 * @param {boolean} preload - Whether to preload the products on mount
 * @returns {{ products: ProductDTO[], loading: boolean, loadProducts: Function }}
 * 
 * Example usage:
 * @example
 * const { products, loading, loadProducts } = useProductAPI(true)
 */
const useProductAPI = (preload = false) => {

    const [products, setProducts] = useState<Core.Products.ProductDTO[]>([])
    /* eslint-disable-next-line */
    const [prefetch, setPrefetch] = useState(Boolean(preload))
    const [loading, setLoading] = useState(false)

    const loadProducts = () => {
        setLoading(true)
        fetch("https://dummyjson.com/products?limit=0")
            .then(response => response.json())
            .then((data: Core.Products.ProductAPIResponse) => setProducts(data.products))
            .finally(() => setLoading(false))
    }


    useEffect(() => {
        /* eslint-disable-next-line */
        if (prefetch) loadProducts()
    }, [prefetch])

    return { products, loading, loadProducts }
}


type ProductCategoryAPIResponse = ProductCategory[]

export interface ProductCategory {
  slug: string
  name: string
  url: string
}

const useCategoryAPI = (): { categories: string[] } => {
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((response) => response.json())
      .then((data: ProductCategoryAPIResponse) => {
        return data.map((cat) => cat.name);
      })
      .then((cats) => setCategories(cats));
  }, []);

  return { categories };
}; 


interface SelectionPageProps {
    preload?: boolean
}

const SelectionPage: FC<SelectionPageProps> = ({ preload }) => {


    const { products, loading, loadProducts } = useProductAPI(preload);

    const {categories} = useCategoryAPI() as { categories: Core.Products.ProductDTO["category"][] };

    const handleCategories = (categorie: string) => {
        console.log(categorie)
    }

    const handleSearch = (search: string) => {
        console.log(search)
    }

    return (
        <div className="row g-4">

            {/* Colonne gauche : filtres + action */}
            <aside className="col-lg-4">
                <ProductFilter categories={categories } onChangeCategory={handleCategories} onChangeText={handleSearch}/>

                <div className="d-grid mt-3">
                    <button className="btn btn-primary" onClick={loadProducts} disabled={loading}>Load Products</button>
                </div>
            </aside>

            {/* Colonne droite : résultats */}
            <section className="col-lg-8">
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h2 className="h5 mb-0">Produits</h2>
                    <span className="badge text-bg-primary rounded-pill">Nombre de produits: {products.length}</span>
                </div>

                {loading &&
                    <div className="d-flex align-items-center gap-2 text-body-secondary mb-3">
                        <div className="spinner-border spinner-border-sm" role="status"></div>
                        <span>Loading...</span>
                    </div>
                }

                {!products.length && <div className="alert alert-light border text-center">Pas de produits</div>}

                {
                    products.map(product => (
                        <ProductItem key={product.id} item={product} selected />
                    ))
                }
            </section>

        </div>
    )
}


export default SelectionPage;