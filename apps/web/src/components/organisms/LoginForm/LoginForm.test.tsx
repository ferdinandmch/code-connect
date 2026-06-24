import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { LoginForm } from '.'

describe('LoginForm', () => {
  it('renders all form fields and login button', () => {
    render(
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    )
    expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
    expect(screen.getByLabelText('Senha')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument()
    expect(screen.getByText('ou entre com outras contas')).toBeInTheDocument()
    expect(screen.getByText(/Crie seu cadastro/)).toBeInTheDocument()
  })
})
