import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import ProductCard from './ProductCard'
import { CartProvider } from '../context/CartContext'

test('renders product name', () => {
  const product = {
    id: 101,
    name: 'Test Product',
    description: 'Testing description',
    price: 10,
    category: 'Test',
    image: 'https://example.com/test.jpg',
  }

  render(
    <CartProvider>
      <ProductCard product={product} />
    </CartProvider>,
  )

  expect(screen.getByText('Test Product')).toBeInTheDocument()
})