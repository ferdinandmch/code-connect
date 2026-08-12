import { Logo } from '../../atoms/Logo'

interface AuthTemplateProps {
  bannerSrc: string
  bannerAlt: string
  showLogoOverlay?: boolean
  children: React.ReactNode
}

export function AuthTemplate({ bannerSrc, bannerAlt, showLogoOverlay = true, children }: AuthTemplateProps) {
  return (
    <div className="min-h-screen bg-grafite flex items-center justify-center p-4 relative overflow-hidden">

      {/* Watermark top-left */}
      <img
        src="/watermark-cc.svg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width="407"
        height="486"
        className="absolute -top-8 -left-16 w-[407px] h-[486px] opacity-30 pointer-events-none"
      />

      {/* Watermark bottom-right */}
      <img
        src="/watermark-cc.svg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width="407"
        height="486"
        className="absolute -bottom-8 -right-16 w-[407px] h-[486px] opacity-30 pointer-events-none"
      />

      {/* Card */}
      <div className="w-full max-w-3xl bg-cinza-escuro rounded-[32px] border border-black overflow-hidden flex relative z-10">
        {/* Left: banner */}
        <div className="hidden md:block w-[44%] shrink-0 relative">
          <img
            src={bannerSrc}
            alt={bannerAlt}
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
          {/* Logo overlay */}
          {showLogoOverlay && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
              <Logo />
            </div>
          )}
        </div>

        {/* Right: form slot */}
        <div className="flex-1 flex flex-col justify-center px-8 py-10">
          {children}
        </div>
      </div>
    </div>
  )
}
