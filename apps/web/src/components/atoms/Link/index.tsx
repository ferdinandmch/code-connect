import { Link as RouterLink } from 'react-router'

interface LinkProps {
  to: string
  variant?: 'default' | 'accent'
  children: React.ReactNode
}

export function Link({ to, variant = 'default', children }: LinkProps) {
  const colorClass = variant === 'accent' ? 'text-verde-destaque hover:text-verde-destaque-hover' : 'text-offwhite hover:text-gray-300'

  return (
    <RouterLink to={to} className={`text-lg transition-colors focus-visible:ring-2 focus-visible:ring-verde-destaque focus-visible:outline-none rounded-sm ${colorClass}`}>
      {children}
    </RouterLink>
  )
}
