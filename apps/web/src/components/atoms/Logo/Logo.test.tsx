import { render, screen } from '@testing-library/react'
import { axe } from 'vitest-axe'
import { Logo } from '.'

describe('Logo', () => {
  it('renders the logo image', () => {
    render(<Logo />)
    expect(screen.getByAltText('Code Connect')).toBeInTheDocument()
  })

  it('has no WCAG 2 AA violations', async () => {
    const { container } = render(<Logo />)
    expect(await axe(container, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).toHaveNoViolations()
  })
})
