import { render, screen } from '@testing-library/react'
import { axe } from 'vitest-axe'
import { Divider } from '.'

describe('Divider', () => {
  it('renders the divider text', () => {
    render(<Divider text="ou entre com outras contas" />)
    expect(screen.getByText('ou entre com outras contas')).toBeInTheDocument()
  })

  it('has no WCAG 2 AA violations', async () => {
    const { container } = render(<Divider text="ou entre com outras contas" />)
    expect(await axe(container, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).toHaveNoViolations()
  })
})
