interface SocialButtonProps {
  iconSrc: string
  iconAlt: string
  label: string
  layout?: 'horizontal' | 'vertical'
  onClick?: () => void
}

export function SocialButton({ iconSrc, iconAlt, label, layout = 'vertical', onClick }: SocialButtonProps) {
  if (layout === 'vertical') {
    return (
      <button
        type="button"
        onClick={onClick}
        className="flex flex-col items-center gap-1 cursor-pointer"
      >
        <img src={iconSrc} alt={iconAlt} className="w-8 h-8" />
        <span className="text-offwhite text-xs">{label}</span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gray-600 bg-transparent text-gray-200 text-sm hover:bg-gray-700 transition-colors cursor-pointer"
    >
      <img src={iconSrc} alt={iconAlt} className="w-5 h-5" />
      <span>{label}</span>
    </button>
  )
}
