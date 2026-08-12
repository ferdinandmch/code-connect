import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { getMe } from '../../services/auth'

interface User {
  id: string
  name: string
  email: string
}

export function ProfilePage() {
  const navigate = useNavigate()
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    getMe()
      .then(setUser)
      .catch(() => {
        localStorage.removeItem('token')
        navigate('/login')
      })
  }, [navigate])

  if (!user) {
    return (
      <div className="min-h-screen bg-fundo-escuro flex items-center justify-center">
        <p className="text-offwhite text-lg">Carregando...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-fundo-escuro flex items-center justify-center">
      <div className="bg-cinza-escuro rounded-2xl p-8 w-full max-w-md flex flex-col gap-6">
        <h1 className="text-2xl font-bold text-white">Perfil</h1>
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-sm text-offwhite/60">Nome</p>
            <p className="text-lg text-offwhite">{user.name}</p>
          </div>
          <div>
            <p className="text-sm text-offwhite/60">Email</p>
            <p className="text-lg text-offwhite">{user.email}</p>
          </div>
        </div>
        <button
          onClick={() => {
            localStorage.removeItem('token')
            navigate('/login')
          }}
          className="px-4 py-2 rounded bg-cinza-medio text-offwhite text-sm hover:bg-cinza-medio/80 transition-colors"
        >
          Sair
        </button>
      </div>
    </div>
  )
}
