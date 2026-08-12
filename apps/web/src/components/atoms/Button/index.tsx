interface ButtonProps {
  variant?: 'primary' | 'social'
  children: React.ReactNode
  type?: 'button' | 'submit' | 'reset'
  onClick?: () => void
  disabled?: boolean
}

export function Button({ variant = 'primary', children, type = 'button', onClick, disabled }: ButtonProps) {
  if (variant === 'social') {
    return (
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gray-600 bg-transparent text-gray-200 text-sm hover:bg-gray-700 transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-verde-destaque focus-visible:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {children}
      </button>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-verde-destaque hover:bg-verde-destaque-hover text-verde-petroleo font-semibold text-base transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-verde-petroleo focus-visible:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {children}
    </button>
  )
}
