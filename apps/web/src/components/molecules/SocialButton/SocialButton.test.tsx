import { render, screen } from '@testing-library/react'
import { axe } from 'vitest-axe'
import { SocialButton } from '.'

describe('SocialButton', () => {
  it('renders label and icon', () => {
    render(<SocialButton iconSrc="/Github.png" iconAlt="GitHub" label="Github" />)
    expect(screen.getByText('Github')).toBeInTheDocument()
    expect(screen.getByAltText('GitHub')).toBeInTheDocument()
  })

  it('has no WCAG 2 AA violations', async () => {
    const { container } = render(<SocialButton iconSrc="/Github.png" iconAlt="GitHub" label="Github" />)
    expect(await axe(container, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).toHaveNoViolations()
  })
})
