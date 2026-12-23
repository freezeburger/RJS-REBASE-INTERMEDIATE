

import { useState, useEffect, useMemo } from "react"
import type { FC } from "react"

/**
 * Application Imports
 */

import * as Features from "@/features"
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

    const [selectedCategory, setSelectedCategory] = useState<string>("");

    const [searchText, setSearchText] = useState<string>("");

    const handleCategories = (categorie: string) => {
        setSelectedCategory(categorie.replace(/\s+/g, '-').toLocaleLowerCase())
    }

    const handleSearch = (search: string) => {
      setSearchText(search.toLocaleLowerCase())
    }

    const filteredProducts = useMemo(() => products.filter(product => {
        const matchesCategory = selectedCategory ? product.category === selectedCategory : true;
        const matchesSearch = searchText ? product.title.toLowerCase().includes(searchText) : true;
        return matchesCategory && matchesSearch;
    }), [products, selectedCategory, searchText]);

    const [selectedProduct, setSelectedProduct] = useState<Core.Products.ProductDTO | null>(null);

    const handleSelectProduct = (product: Core.Products.ProductDTO) => {
        setSelectedProduct(product === selectedProduct ? null : product);
    }

    return (
        <div className="row g-4">

            {/* Colonne gauche : filtres + action */}
            <aside className="col-lg-4">
                <Features.ProductFilter categories={categories } onChangeCategory={handleCategories} onChangeText={handleSearch}/>

                <div className="d-grid mt-3">
                    <button className="btn btn-primary" onClick={loadProducts} disabled={loading}>Load Products</button>
                </div>
            </aside>

            {/* Colonne droite : résultats */}
            <section className="col-lg-8">
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h2 className="h5 mb-0">Produits</h2>
                    <span className="badge text-bg-primary rounded-pill">Nombre de produits: {filteredProducts.length}</span>
                </div>

                {loading &&
                    <div className="d-flex align-items-center gap-2 text-body-secondary mb-3">
                        <div className="spinner-border spinner-border-sm" role="status"></div>
                        <span>Loading...</span>
                    </div>
                }

                {!filteredProducts.length && <div className="alert alert-light border text-center">Pas de produits</div>}

                {
                    filteredProducts.map(product => (
                        <Features.ProductItem 
                            key={product.id} 
                            item={product} 
                            selected={selectedProduct === product} 
                            onSelect={handleSelectProduct}/>
                    ))
                }
            </section>

        </div>
    )
}


export default SelectionPage;