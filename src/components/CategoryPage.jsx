import { Link, useParams } from 'react-router-dom'
import ProductList from './ProductList'
import { useCart } from '../context/CartContext'

function CategoryPage({ products }) {
  const { category } = useParams()
  const categoryName = decodeURIComponent(category || '')
  const { addToCart } = useCart()

  const filteredProducts = products.filter(
    (product) => product.category.toLowerCase() === categoryName.toLowerCase(),
  )

  return (
    <div className="category-page">
      <h2 className="category-title">{categoryName} Products</h2>

      {filteredProducts.length === 0 ? (
        <div className="empty-category">
          <p>😕 No products found in this category</p>
          <Link to="/" className="back-home-link">
            ← Back to all products
          </Link>
        </div>
      ) : (
        <ProductList products={filteredProducts} onAddToCart={addToCart} />
      )}
    </div>
  )
}

export default CategoryPage