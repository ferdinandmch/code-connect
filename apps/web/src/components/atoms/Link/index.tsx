import { Link as RouterLink } from 'react-router'

interface LinkProps {
  to: string
  variant?: 'default' | 'accent'
  children: React.ReactNode
}

export function Link({ to, variant = 'default', children }: LinkProps) {
  const colorClass = variant === 'accent' ? 'text-emerald-400 hover:text-emerald-300' : 'text-gray-400 hover:text-gray-300'

  return (
    <RouterLink to={to} className={`text-sm transition-colors ${colorClass}`}>
      {children}
    </RouterLink>
  )
}
