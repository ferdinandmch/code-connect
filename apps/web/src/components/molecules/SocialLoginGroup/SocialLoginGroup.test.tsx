import { render, screen } from '@testing-library/react'
import { axe } from 'vitest-axe'
import { SocialLoginGroup } from '.'

describe('SocialLoginGroup', () => {
  it('renders divider and both social buttons', () => {
    render(<SocialLoginGroup />)
    expect(screen.getByText('ou entre com outras contas')).toBeInTheDocument()
    expect(screen.getByText('Github')).toBeInTheDocument()
    expect(screen.getByText('Gmail')).toBeInTheDocument()
  })

  it('has no WCAG 2 AA violations', async () => {
    const { container } = render(<SocialLoginGroup />)
    expect(await axe(container, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).toHaveNoViolations()
  })
})
