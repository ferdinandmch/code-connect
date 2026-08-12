import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import { Checkbox } from '.'

describe('Checkbox', () => {
  it('renders label', () => {
    render(<Checkbox id="remember" label="Lembrar-me" />)
    expect(screen.getByLabelText('Lembrar-me')).toBeInTheDocument()
  })

  it('reflects checked state', () => {
    render(<Checkbox id="remember" label="Lembrar-me" checked onChange={() => {}} />)
    expect(screen.getByRole('checkbox')).toBeChecked()
  })

  it('calls onChange when clicked', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Checkbox id="remember" label="Lembrar-me" checked={false} onChange={onChange} />)
    await user.click(screen.getByRole('checkbox'))
    expect(onChange).toHaveBeenCalled()
  })

  it('has no WCAG 2 AA violations', async () => {
    const { container } = render(<Checkbox id="remember" label="Lembrar-me" />)
    expect(await axe(container, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).toHaveNoViolations()
  })
})
