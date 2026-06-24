import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { LoginPage } from '.'

describe('LoginPage', () => {
  it('renders login heading and banner', () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    )
    expect(screen.getByText('Login')).toBeInTheDocument()
    expect(screen.getByAltText('Code Connect')).toBeInTheDocument()
  })
})
