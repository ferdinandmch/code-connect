import { render, screen } from '@testing-library/react'
import { AuthTemplate } from '.'

describe('AuthTemplate', () => {
  it('renders children and banner image', () => {
    render(
      <AuthTemplate bannerSrc="/banner-login.png" bannerAlt="Code Connect">
        <p>Form content</p>
      </AuthTemplate>
    )
    expect(screen.getByText('Form content')).toBeInTheDocument()
    expect(screen.getByAltText('Code Connect')).toBeInTheDocument()
  })
})
