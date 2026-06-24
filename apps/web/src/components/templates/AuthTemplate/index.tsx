interface AuthTemplateProps {
  bannerSrc: string
  bannerAlt: string
  children: React.ReactNode
}

export function AuthTemplate({ bannerSrc, bannerAlt, children }: AuthTemplateProps) {
  return (
    <div className="min-h-screen bg-[#0D1117] flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-[#1C2432] rounded-2xl border border-gray-700/50 overflow-hidden flex">
        {/* Left: banner */}
        <div className="hidden md:block w-[44%] shrink-0">
          <img
            src={bannerSrc}
            alt={bannerAlt}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: form slot */}
        <div className="flex-1 flex flex-col justify-center px-8 py-10">
          {children}
        </div>
      </div>
    </div>
  )
}
