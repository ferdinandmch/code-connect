import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { axe } from 'vitest-axe'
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

  it('has no WCAG 2 AA violations', async () => {
    const { container } = render(
      <MemoryRouter>
        <Link to="/test">Clique aqui</Link>
      </MemoryRouter>
    )
    expect(await axe(container, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).toHaveNoViolations()
  })
})
