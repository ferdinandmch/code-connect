import { Button } from '../../atoms/Button'

interface SocialButtonProps {
  iconSrc: string
  iconAlt: string
  label: string
  onClick?: () => void
}

export function SocialButton({ iconSrc, iconAlt, label, onClick }: SocialButtonProps) {
  return (
    <Button variant="social" onClick={onClick}>
      <img src={iconSrc} alt={iconAlt} className="w-5 h-5" />
      <span>{label}</span>
    </Button>
  )
}
