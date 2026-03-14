import { useMemo, useState } from 'react'
import ProductList from './ProductList'
import { useCart } from '../context/CartContext'

function HomePage({ products, searchTerm }) {
  const { addToCart, addToRecent, recentlyViewed } = useCart()
  const [sortBy, setSortBy] = useState('name')
  const normalizedSearch = searchTerm.trim().toLowerCase()

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(normalizedSearch),
    )
  }, [products, normalizedSearch])

  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price
      if (sortBy === 'price-high') return b.price - a.price
      return a.name.localeCompare(b.name)
    })
  }, [filteredProducts, sortBy])

  return (
    <div className="home-page">
      <div className="products-toolbar">
        <label htmlFor="sort-select" className="sort-label">Sort by:</label>
        <select
          id="sort-select"
          className="sort-select"
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
        >
          <option value="name">Name</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>

      {normalizedSearch && (
        <p className="search-results-text">
          Found {sortedProducts.length} product{sortedProducts.length === 1 ? '' : 's'}
        </p>
      )}

      {sortedProducts.length > 0 ? (
        <ProductList
          products={sortedProducts}
          onAddToCart={addToCart}
          onViewProduct={addToRecent}
        />
      ) : (
        <p className="empty-state">No products found</p>
      )}

      {recentlyViewed.length > 0 && (
        <ProductList
          title="Recently Viewed"
          products={recentlyViewed}
          onAddToCart={addToCart}
          onViewProduct={addToRecent}
        />
      )}
    </div>
  )
}

export default HomePage