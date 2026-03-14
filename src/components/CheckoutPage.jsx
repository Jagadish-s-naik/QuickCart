import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function CheckoutPage() {
  const navigate = useNavigate()
  const { cart, getTotalPrice, placeOrder } = useCart()
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (cart.length === 0) {
      return
    }

    placeOrder(form)
    navigate('/')
  }

  return (
    <div className="checkout-page">
      <h1 className="category-title">Checkout</h1>

      {cart.length === 0 ? (
        <div className="empty-category">
          <p>Your cart is empty. Add items before checkout.</p>
          <Link to="/" className="back-home-link">
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="checkout-content">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h2>Shipping Details</h2>
            <input
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Full name"
              required
            />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              required
            />
            <input
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Address"
              required
            />
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="City"
              required
            />
            <input
              name="postalCode"
              value={form.postalCode}
              onChange={handleChange}
              placeholder="Postal code"
              required
            />
            <button type="submit" className="checkout-btn">Place Order</button>
          </form>

          <aside className="cart-summary">
            <h2>Order Summary</h2>
            <ul className="checkout-items">
              {cart.map((item) => (
                <li key={item.id} className="checkout-item">
                  <span>{item.name} × {item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="cart-page-total">
              <span>Total:</span>
              <span>${getTotalPrice().toFixed(2)}</span>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}

export default CheckoutPage