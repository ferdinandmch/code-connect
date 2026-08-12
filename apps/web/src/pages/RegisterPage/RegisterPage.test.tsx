import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { axe } from 'vitest-axe'
import { RegisterPage } from '.'

describe('RegisterPage', () => {
  it('renders register heading and banner', () => {
    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>
    )
    expect(screen.getByText('Cadastro')).toBeInTheDocument()
    expect(screen.getAllByAltText('Code Connect').length).toBeGreaterThanOrEqual(1)
  })

  it('has no WCAG 2 AA violations', async () => {
    const { container } = render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>
    )
    expect(await axe(container, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).toHaveNoViolations()
  })
})
