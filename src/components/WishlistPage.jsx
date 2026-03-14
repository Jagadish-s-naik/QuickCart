import { Link } from 'react-router-dom'
import ProductList from './ProductList'
import { useCart } from '../context/CartContext'

function WishlistPage() {
  const {
    wishlist,
    addToCart,
    addToRecent,
  } = useCart()

  return (
    <div className="wishlist-page">
      <h1 className="category-title">Your Wishlist</h1>

      {wishlist.length === 0 ? (
        <div className="empty-category">
          <p>💔 Your wishlist is empty</p>
          <Link to="/" className="back-home-link">
            Browse products
          </Link>
        </div>
      ) : (
        <ProductList
          title="Saved Items"
          products={wishlist}
          onAddToCart={addToCart}
          onViewProduct={addToRecent}
        />
      )}
    </div>
  )
}

export default WishlistPage