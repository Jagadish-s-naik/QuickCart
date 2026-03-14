import ProductList from './ProductList'
import { useCart } from '../context/CartContext'

function HomePage({ products, searchTerm }) {
  const { addToCart } = useCart()
  const normalizedSearch = searchTerm.trim().toLowerCase()
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(normalizedSearch),
  )

  return (
    <div className="home-page">
      {normalizedSearch && (
        <p className="search-results-text">
          Found {filteredProducts.length} product{filteredProducts.length === 1 ? '' : 's'}
        </p>
      )}

      {filteredProducts.length > 0 ? (
        <ProductList products={filteredProducts} onAddToCart={addToCart} />
      ) : (
        <p className="empty-state">No products found</p>
      )}
    </div>
  )
}

export default HomePage