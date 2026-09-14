import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { authService } from '../api/auth.service'
import type { UserPerfil, ClienteCreateAccount } from '../api/types'
import { clearTokens, getAccessToken, getStoredUser, setStoredUser, setTokens } from '../../../services/connerct'
import { perfilService } from '../../../services/perfils/perfil.service'

type AuthState = {
  user: UserPerfil | null
  isAuthenticated: boolean
  loading: boolean
  initializing: boolean
  login: (email: string, password: string) => Promise<void>
  register: (data: ClienteCreateAccount) => Promise<UserPerfil>
  logout: () => void
  setUser: (u: UserPerfil | null) => void
}

export const AuthContext = createContext<AuthState | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<UserPerfil | null>(() => getStoredUser<UserPerfil>())
  const [loading, setLoading] = useState(false)
  const [initializing, setInitializing] = useState(true)

  useEffect(() => {
    const token = getAccessToken()
    const stored = getStoredUser<UserPerfil>()
    if (token && stored) setUserState(stored)
    setInitializing(false)
  }, [])

  const setUser = useCallback((u: UserPerfil | null) => {
    setUserState(u)
    if (u) setStoredUser(u)
    else localStorage.removeItem('uondo_user')
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    setLoading(true)
    try {
      const tokens = await authService.singIn({ email, password })
      setTokens(tokens)
      const user:any = await perfilService.confidential()
      const fallbackUser: UserPerfil = (getStoredUser<UserPerfil>() ?? {
        id: user.id,
        nome: user.nome,
        email:user.email,
        telefone: user.telefone,
        papel: user.papel,
        ativo: user.ativo
      }) as UserPerfil

      setUser(fallbackUser)
      
    } finally {
      setLoading(false)
    }
  }, [setUser])

  const register = useCallback(async (data: ClienteCreateAccount) => {
    setLoading(true)
    try {
      const created = await authService.singUp(data)
      return created
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    clearTokens()
    setUserState(null)
  }, [])

  const value = useMemo<AuthState>(
    () => ({
      user,
      isAuthenticated: !!user && !!getAccessToken(),
      loading,
      initializing,
      login,
      register,
      logout,
      setUser,
    }),
    [user, loading, initializing, login, register, logout, setUser]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
