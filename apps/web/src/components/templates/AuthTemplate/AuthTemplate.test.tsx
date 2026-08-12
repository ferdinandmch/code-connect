import { render, screen } from '@testing-library/react'
import { axe } from 'vitest-axe'
import { AuthTemplate } from '.'

describe('AuthTemplate', () => {
  it('renders children and banner image', () => {
    render(
      <AuthTemplate bannerSrc="/banner-login.png" bannerAlt="Code Connect">
        <p>Form content</p>
      </AuthTemplate>
    )
    expect(screen.getByText('Form content')).toBeInTheDocument()
    expect(screen.getAllByAltText('Code Connect')).toHaveLength(2)
  })

  it('has no WCAG 2 AA violations', async () => {
    const { container } = render(
      <AuthTemplate bannerSrc="/banner-login.png" bannerAlt="Code Connect">
        <p>Form content</p>
      </AuthTemplate>
    )
    expect(await axe(container, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).toHaveNoViolations()
  })
})
