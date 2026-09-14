import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { authApi } from '../api/authApi'
import type { UserPerfil, ClienteCreateAccount } from '../api/types'
import { clearTokens, getAccessToken, getStoredUser, setStoredUser, setTokens } from '../../../services/connerct'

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

  // restaura sessão ao carregar — se há token mas sem user, tenta manter user do storage
  useEffect(() => {
    const token = getAccessToken()
    const stored = getStoredUser<UserPerfil>()
    if (token && stored) setUserState(stored)
    // opcional: validar token com refresh silencioso poderia ir aqui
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
      const tokens = await authApi.singIn({ email, password })
      setTokens(tokens)

      // backend não retorna user no login — decodifica payload mínimo ou busca perfil depois
      // por ora cria user temporário a partir do e-mail para manter isAuthenticated
      const fallbackUser: UserPerfil = (getStoredUser<UserPerfil>() ?? {
        id: 'me',
        nome: email.split('@')[0],
        email,
        telefone: '',
        papel: 'cliente',
        ativo: true,
      }) as UserPerfil

      setUser(fallbackUser)
    } finally {
      setLoading(false)
    }
  }, [setUser])

  const register = useCallback(async (data: ClienteCreateAccount) => {
    setLoading(true)
    try {
      const created = await authApi.singUp(data)
      // não loga automaticamente — deixa o chamador decidir fazer login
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
