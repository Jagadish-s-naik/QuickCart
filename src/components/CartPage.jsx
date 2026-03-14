import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import '../styles/CartPage.css'

function CartPage() {
  const {
    cart,
    isLoading,
    updateQuantity,
    removeFromCart,
    getTotalPrice,
  } = useCart()

  if (isLoading) {
    return (
      <div className="cart-page">
        <h1>Shopping Cart</h1>
        <p>Loading cart...</p>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="empty-cart-page">
          <p>Your cart is empty</p>
          <Link to="/" className="continue-shopping-link">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-page-content">
          <div className="cart-items-list">
            {cart.map((item) => (
              <div key={item.id} className="cart-page-item">
                <img src={item.image} alt={item.name} />

                <div className="cart-page-item-details">
                  <h3 className="cart-page-item-name">{item.name}</h3>
                  <p className="cart-page-item-price">${item.price.toFixed(2)}</p>
                  <p className="cart-page-item-subtotal">
                    Subtotal: ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>

                <div className="cart-page-item-quantity">
                  <button
                    className="quantity-btn"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span className="quantity-display">{item.quantity}</span>
                  <button
                    className="quantity-btn"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Remove ${item.name}`}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="cart-page-total">
              <span>Total:</span>
              <span>${getTotalPrice().toFixed(2)}</span>
            </div>
            <div className="cart-page-actions">
              <Link to="/" className="continue-shopping-link">
                Continue Shopping
              </Link>
              <Link to="/checkout" className="checkout-btn">Checkout</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CartPage