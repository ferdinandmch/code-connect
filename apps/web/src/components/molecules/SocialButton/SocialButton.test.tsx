import { render, screen } from '@testing-library/react'
import { SocialButton } from '.'

describe('SocialButton', () => {
  it('renders label and icon', () => {
    render(<SocialButton iconSrc="/Github.png" iconAlt="GitHub" label="Github" />)
    expect(screen.getByText('Github')).toBeInTheDocument()
    expect(screen.getByAltText('GitHub')).toBeInTheDocument()
  })
})
