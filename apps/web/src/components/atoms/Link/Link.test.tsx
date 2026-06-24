import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { Link } from '.'

describe('Link', () => {
  it('renders children', () => {
    render(
      <MemoryRouter>
        <Link to="/test">Clique aqui</Link>
      </MemoryRouter>
    )
    expect(screen.getByText('Clique aqui')).toBeInTheDocument()
  })

  it('renders accent variant with correct text', () => {
    render(
      <MemoryRouter>
        <Link to="/register" variant="accent">Crie seu cadastro!</Link>
      </MemoryRouter>
    )
    const link = screen.getByText('Crie seu cadastro!')
    expect(link).toBeInTheDocument()
  })
})
