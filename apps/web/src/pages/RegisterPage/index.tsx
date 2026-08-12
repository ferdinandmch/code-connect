import { RegisterForm } from '../../components/organisms/RegisterForm'
import { AuthTemplate } from '../../components/templates/AuthTemplate'

export function RegisterPage() {
  return (
    <AuthTemplate bannerSrc="/banner-cadastro.png" bannerAlt="Code Connect">
      <RegisterForm />
    </AuthTemplate>
  )
}
