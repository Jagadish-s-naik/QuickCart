/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const CartContext = createContext()

export const useCart = () => {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }

  return context
}

export function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('quickcart-cart', [])
  const [wishlist, setWishlist] = useLocalStorage('quickcart-wishlist', [])
  const [recentlyViewed, setRecentlyViewed] = useLocalStorage('recent', [])
  const [orders, setOrders] = useLocalStorage('quickcart-orders', [])
  const [theme, setTheme] = useLocalStorage('theme', 'light')
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setIsLoading(false)
    }, 100)

    return () => clearTimeout(timeoutId)
  }, [])

  useEffect(() => {
    document.body.className = theme
  }, [theme])

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === product.id)

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }

      return [...currentCart, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== productId),
    )
  }

  const clearCart = () => {
    setCart([])
  }

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId)
      return
    }

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item,
      ),
    )
  }

  const toggleCart = () => {
    setIsCartOpen((open) => !open)
  }

  const addToRecent = (product) => {
    setRecentlyViewed((currentRecent) => {
      const filtered = currentRecent.filter((item) => item.id !== product.id)
      return [product, ...filtered].slice(0, 5)
    })
  }

  const toggleWishlist = (product) => {
    setWishlist((currentWishlist) => {
      const exists = currentWishlist.some((item) => item.id === product.id)

      if (exists) {
        return currentWishlist.filter((item) => item.id !== product.id)
      }

      return [...currentWishlist, product]
    })
  }

  const removeFromWishlist = (productId) => {
    setWishlist((currentWishlist) =>
      currentWishlist.filter((item) => item.id !== productId),
    )
  }

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId)
  }

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
  }

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const placeOrder = (shippingDetails) => {
    const order = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      items: cart,
      total: getTotalPrice(),
      shippingDetails,
    }

    setOrders((currentOrders) => [order, ...currentOrders])
    clearCart()
    return order
  }

  const value = {
    cart,
    wishlist,
    recentlyViewed,
    orders,
    theme,
    isCartOpen,
    isLoading,
    addToCart,
    removeFromCart,
    clearCart,
    updateQuantity,
    toggleCart,
    addToRecent,
    toggleWishlist,
    removeFromWishlist,
    isInWishlist,
    toggleTheme,
    getTotalItems,
    getTotalPrice,
    placeOrder,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}