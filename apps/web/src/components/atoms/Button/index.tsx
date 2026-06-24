interface ButtonProps {
  variant?: 'primary' | 'social'
  children: React.ReactNode
  type?: 'button' | 'submit' | 'reset'
  onClick?: () => void
}

export function Button({ variant = 'primary', children, type = 'button', onClick }: ButtonProps) {
  if (variant === 'social') {
    return (
      <button
        type={type}
        onClick={onClick}
        className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gray-600 bg-transparent text-gray-200 text-sm hover:bg-gray-700 transition-colors cursor-pointer"
      >
        {children}
      </button>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-gray-900 font-semibold text-base transition-colors cursor-pointer"
    >
      {children}
    </button>
  )
}
