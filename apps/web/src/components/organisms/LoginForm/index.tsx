import { useState } from 'react'
import { Button } from '../../atoms/Button'
import { Checkbox } from '../../atoms/Checkbox'
import { Input } from '../../atoms/Input'
import { Link } from '../../atoms/Link'
import { SocialLoginGroup } from '../../molecules/SocialLoginGroup'

export function LoginForm() {
  const [rememberMe, setRememberMe] = useState(true)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-white">Login</h1>
        <p className="text-sm text-gray-300">Boas-vindas! Faça seu login.</p>
      </div>

      <div className="flex flex-col gap-4">
        <Input
          id="username"
          label="Email ou usuário"
          type="text"
          placeholder="usuario123"
        />
        <Input
          id="password"
          label="Senha"
          type="password"
          placeholder="••••••"
        />
      </div>

      <div className="flex items-center justify-between">
        <Checkbox
          id="remember"
          label="Lembrar-me"
          checked={rememberMe}
          onChange={(e) => setRememberMe(e.target.checked)}
        />
        <Link to="/forgot-password" variant="default">
          Esqueci a senha
        </Link>
      </div>

      <Button variant="primary" type="submit">
        Login →
      </Button>

      <SocialLoginGroup />

      <div className="text-center text-sm text-gray-400">
        Ainda não tem conta?{' '}
        <Link to="/register" variant="accent">
          Crie seu cadastro! 📋
        </Link>
      </div>
    </div>
  )
}
