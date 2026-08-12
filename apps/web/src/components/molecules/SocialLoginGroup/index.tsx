import { Divider } from '../../atoms/Divider'
import { SocialButton } from '../SocialButton'

export function SocialLoginGroup() {
  return (
    <div className="flex flex-col gap-4">
      <Divider text="ou entre com outras contas" />
      <div className="flex justify-center gap-6">
        <SocialButton
          iconSrc="/Github.png"
          iconAlt="GitHub"
          label="Github"
          layout="vertical"
        />
        <SocialButton
          iconSrc="/Google.png"
          iconAlt="Google"
          label="Gmail"
          layout="vertical"
        />
      </div>
    </div>
  )
}
