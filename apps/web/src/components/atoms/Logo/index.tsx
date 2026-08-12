interface LogoProps {
  className?: string
}

export function Logo({ className = '' }: LogoProps) {
  return (
    <img
      src="/code_connect_junto.png"
      alt="Code Connect"
      className={`h-10 w-auto ${className}`}
    />
  )
}
