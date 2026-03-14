import '../styles/ProductCard.css'
import { useCart } from '../context/CartContext'

function ProductCard({ product, onAddToCart = () => {}, onViewProduct = () => {} }) {
  const { toggleWishlist, isInWishlist } = useCart()
  const wishlisted = isInWishlist(product.id)

  const handleAddToCart = () => {
    onViewProduct(product)
    onAddToCart(product)
  }

  return (
    <article className="product-card">
      <div className="product-image-container">
        <button
          className={`wishlist-btn ${wishlisted ? 'active' : ''}`}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={() => toggleWishlist(product)}
        >
          {wishlisted ? '♥' : '♡'}
        </button>
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          onClick={() => onViewProduct(product)}
        />
      </div>
      <div className="product-info">
        <h3 className="product-name" onClick={() => onViewProduct(product)}>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <span className="product-category">{product.category}</span>
        </div>
        <button className="add-to-cart-btn" onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </article>
  )
}

export default ProductCard
