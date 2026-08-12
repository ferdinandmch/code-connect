import { LoginForm } from '../../components/organisms/LoginForm'
import { AuthTemplate } from '../../components/templates/AuthTemplate'

export function LoginPage() {
  return (
    <AuthTemplate bannerSrc="/banner-login.png" bannerAlt="Code Connect" showLogoOverlay={false}>
      <LoginForm />
    </AuthTemplate>
  )
}
