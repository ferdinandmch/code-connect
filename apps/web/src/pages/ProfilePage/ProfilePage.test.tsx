import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, it, expect, vi } from 'vitest'
import { ProfilePage } from '.'

vi.mock('../../services/auth', () => ({
  getMe: vi.fn().mockResolvedValue({ id: '1', name: 'John', email: 'john@test.com' }),
}))

describe('ProfilePage', () => {
  it('renders user info after loading', async () => {
    render(
      <MemoryRouter>
        <ProfilePage />
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(screen.getByText('John')).toBeInTheDocument()
      expect(screen.getByText('john@test.com')).toBeInTheDocument()
    })
  })
})
