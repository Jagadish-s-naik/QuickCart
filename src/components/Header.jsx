import { Link, useNavigate } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import SearchBar from './SearchBar'
import '../styles/Header.css'

function Header({ searchTerm, onSearchChange }) {
  const navigate = useNavigate()
  const { getTotalItems, toggleCart, theme, toggleTheme, wishlist } = useCart()

  const categories = [...new Set(products.map((product) => product.category))]

  const handleSearchChange = (value) => {
    onSearchChange(value)
    navigate('/')
  }

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-top">
          <Link to="/" className="header-logo">
            <h1 className="header-title">🛒 QuickCart</h1>
          </Link>

          <div className="header-actions">
            <button className="theme-btn" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'light' ? '🌙' : '☀️'}
            </button>

            <button className="cart-icon-btn" onClick={toggleCart} aria-label="Open cart">
              🛒
              {getTotalItems() > 0 && <span className="cart-badge">{getTotalItems()}</span>}
            </button>
          </div>
        </div>

        <nav className="header-nav">
          <Link to="/" className="nav-link">
            Home
          </Link>
          {categories.map((category) => (
            <Link key={category} to={`/category/${category}`} className="nav-link">
              {category}
            </Link>
          ))}
          <Link to="/wishlist" className="nav-link">
            Wishlist ({wishlist.length})
          </Link>
          <Link to="/cart" className="nav-link">
            Cart
          </Link>
        </nav>

        <SearchBar searchTerm={searchTerm} onSearchChange={handleSearchChange} />
      </div>
    </header>
  )
}

export default Header
