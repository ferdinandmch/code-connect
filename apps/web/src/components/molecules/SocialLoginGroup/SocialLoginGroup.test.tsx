import { render, screen } from '@testing-library/react'
import { SocialLoginGroup } from '.'

describe('SocialLoginGroup', () => {
  it('renders divider and both social buttons', () => {
    render(<SocialLoginGroup />)
    expect(screen.getByText('ou entre com outras contas')).toBeInTheDocument()
    expect(screen.getByText('Github')).toBeInTheDocument()
    expect(screen.getByText('Gmail')).toBeInTheDocument()
  })
})
