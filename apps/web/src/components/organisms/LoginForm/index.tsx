import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Button } from '../../atoms/Button'
import { Checkbox } from '../../atoms/Checkbox'
import { Input } from '../../atoms/Input'
import { Link } from '../../atoms/Link'
import { SocialLoginGroup } from '../../molecules/SocialLoginGroup'
import { login } from '../../../services/auth'
import { AxiosError } from 'axios'

export function LoginForm() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      const data = await login(email, password)
      localStorage.setItem('token', data.access_token)
      navigate('/profile')
    } catch (err) {
      if (err instanceof AxiosError && err.response?.status === 401) {
        setError('Credenciais inválidas')
      } else {
        setError('Erro ao fazer login. Tente novamente.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-white">Login</h1>
        <p className="text-sm text-offwhite">Boas-vindas! Faça seu login.</p>
      </div>

      {error && (
        <p className="text-red-400 text-sm">{error}</p>
      )}

      <div className="flex flex-col gap-4">
        <Input
          id="username"
          label="Email ou usuário"
          type="text"
          placeholder="usuario123"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          id="password"
          label="Senha"
          type="password"
          placeholder="••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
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

      <Button variant="primary" type="submit" disabled={isLoading}>
        {isLoading ? 'Entrando...' : 'Login'} <span aria-hidden="true">→</span>
      </Button>

      <SocialLoginGroup />

      <div className="flex items-center gap-2">
        <span className="text-lg text-offwhite">Ainda não tem conta?</span>
        <Link to="/register" variant="accent">
          Crie seu cadastro! <span aria-hidden="true">→</span>
        </Link>
      </div>
    </form>
  )
}
