import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { axe } from 'vitest-axe'
import { RegisterForm } from '.'

describe('RegisterForm', () => {
  it('renders all form fields and register button', () => {
    render(
      <MemoryRouter>
        <RegisterForm />
      </MemoryRouter>
    )
    expect(screen.getByLabelText('Nome')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Senha')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /cadastrar/i })).toBeInTheDocument()
    expect(screen.getByText('ou entre com outras contas')).toBeInTheDocument()
    expect(screen.getByText(/Faça seu login/)).toBeInTheDocument()
  })

  it('has no WCAG 2 AA violations', async () => {
    const { container } = render(
      <MemoryRouter>
        <RegisterForm />
      </MemoryRouter>
    )
    expect(await axe(container, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).toHaveNoViolations()
  })
})
