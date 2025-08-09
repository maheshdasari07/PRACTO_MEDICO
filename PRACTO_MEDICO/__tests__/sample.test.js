import { render, screen } from '@testing-library/react'
import Home from '../pages/index'

test('renders home heading', () => {
  render(<Home />)
  expect(screen.getByText(/Your home for health/i)).toBeInTheDocument()
})
