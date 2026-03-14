import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductList from './ProductList'
import { useCart } from '../context/CartContext'

function CategoryPage({ products }) {
  const { category } = useParams()
  const categoryName = decodeURIComponent(category || '')
  const { addToCart, addToRecent } = useCart()
  const [sortBy, setSortBy] = useState('name')

  const filteredProducts = useMemo(() => {
    return products.filter(
      (product) => product.category.toLowerCase() === categoryName.toLowerCase(),
    )
  }, [products, categoryName])

  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price
      if (sortBy === 'price-high') return b.price - a.price
      return a.name.localeCompare(b.name)
    })
  }, [filteredProducts, sortBy])

  return (
    <div className="category-page">
      <h2 className="category-title">{categoryName} Products</h2>

      <div className="products-toolbar">
        <label htmlFor="category-sort-select" className="sort-label">Sort by:</label>
        <select
          id="category-sort-select"
          className="sort-select"
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
        >
          <option value="name">Name</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>

      {sortedProducts.length === 0 ? (
        <div className="empty-category">
          <p>😕 No products found in this category</p>
          <Link to="/" className="back-home-link">
            ← Back to all products
          </Link>
        </div>
      ) : (
        <ProductList
          products={sortedProducts}
          onAddToCart={addToCart}
          onViewProduct={addToRecent}
        />
      )}
    </div>
  )
}

export default CategoryPage