import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Button } from '../../atoms/Button'
import { Checkbox } from '../../atoms/Checkbox'
import { Input } from '../../atoms/Input'
import { Link } from '../../atoms/Link'
import { SocialLoginGroup } from '../../molecules/SocialLoginGroup'
import { login, register } from '../../../services/auth'
import { AxiosError } from 'axios'

export function RegisterForm() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      await register(name, email, password)
      const data = await login(email, password)
      localStorage.setItem('token', data.access_token)
      navigate('/profile')
    } catch (err) {
      if (err instanceof AxiosError && err.response?.status === 409) {
        setError('Email já cadastrado')
      } else {
        setError('Erro ao criar conta. Tente novamente.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-6">
        <h1 className="text-3xl font-semibold text-offwhite">Cadastro</h1>
        <p className="text-2xl text-offwhite">Olá! Preencha seus dados.</p>
      </div>

      {error && (
        <p className="text-red-400 text-sm">{error}</p>
      )}

      <div className="flex flex-col gap-4">
        <Input
          id="name"
          label="Nome"
          type="text"
          placeholder="Nome completo"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          id="email"
          label="Email"
          type="email"
          placeholder="Digite seu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <div className="flex flex-col gap-2">
          <Input
            id="password"
            label="Senha"
            type="password"
            placeholder="••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Checkbox
            id="remember"
            label="Lembrar-me"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
        </div>
      </div>

      <Button variant="primary" type="submit" disabled={isLoading}>
        {isLoading ? 'Cadastrando...' : 'Cadastrar'} <span aria-hidden="true">→</span>
      </Button>

      <SocialLoginGroup />

      <div className="flex items-center gap-2">
        <span className="text-lg text-offwhite">Já tem conta?</span>
        <Link to="/login" variant="accent">
          Faça seu login! <span aria-hidden="true">→</span>
        </Link>
      </div>
    </form>
  )
}
