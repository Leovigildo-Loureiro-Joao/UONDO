import { createContext, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { authService } from '@/features/auth/api/auth.service'
import type { UserPerfil, ClienteCreateAccount, UondoCreateAccount, UserPerfilAcess } from '@/features/auth/api/types'
import { clearTokens, getAccessToken, getStoredUser, setStoredUser, setTokens, type Tokens } from '@/services/connerct'
import { perfilService } from '@/services/perfils/perfil.service'

type AuthState = {
  user: UserPerfil | null
  isAuthenticated: boolean
  loading: boolean
  initializing: boolean
  login: (email: string, password: string) => Promise<UserPerfil>
  loginWithGoogle: (idToken: string) => Promise<UserPerfil>
  register: (data: ClienteCreateAccount) => Promise<UserPerfil>
  registerUondo: (data: UondoCreateAccount) => Promise<UserPerfilAcess>
  masterSing: (data: string) => Promise<any>
  verifyAcess: () => Promise<boolean>
  logout: () => void
  refresh: () => Promise<UserPerfil>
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

  // Guarda contra refreshes concorrentes (ex.: 2 guards a disparar ao
  // mesmo tempo). Sem isto, cada refresh fazia setLoading(true) e
  // re-renderizava toda a árvore + re-disparava o efeito do guard.
  const refreshInflight = useRef<Promise<UserPerfil> | null>(null)

  const auxiliarPerf=useCallback(async (tokens:Tokens,email:string)=>{
        // papel pode vir no token (tokens.papel) ou no /perfil
      let perfil: any = null
      try {
        perfil = await perfilService.confidential()
      } catch {
        // fallback: usa papel do token se /perfil falhar
        perfil = null
      }

      // normaliza papel: pode vir como string ou objeto { codigo }
      const papelRaw = perfil?.papel ?? (tokens as any)?.papel ?? 'cliente'
      const papel = typeof papelRaw === 'string' ? papelRaw : papelRaw?.codigo ?? 'cliente'

      const resolvedUser: UserPerfil = perfil
        ? {
            id: perfil.id,
            nome: perfil.nome,
            email: perfil.email,
            telefone: perfil.telefone ?? '',
            papel,
            ativo: perfil.ativo ?? true,
          }
        : // último fallback: pega do storage já salvo ou monta mínimo
          (getStoredUser<UserPerfil>() ?? {
            id: 'tmp',
            nome: '',
            email,
            telefone: '',
            papel,
            ativo: true,
          }) as UserPerfil

      setUser(resolvedUser)
      return resolvedUser
  }, [setUser])

  const login = useCallback(async (email: string, password: string): Promise<UserPerfil> => {
    setLoading(true)
    try {
      const tokens = await authService.singIn({ email, password })
      setTokens(tokens)
    
      return auxiliarPerf(tokens,email)
    } finally {
      setLoading(false)
    }
  }, [auxiliarPerf])

  const loginWithGoogle = useCallback(async (idToken: string): Promise<UserPerfil> => {
    setLoading(true)
    try {
      const tokens = await authService.googleLogin(idToken)
      setTokens(tokens)
      let perfil: any = null
      try {
        perfil = await perfilService.confidential()
      } catch {
        perfil = null
      }
      const papelRaw = perfil?.papel ?? (tokens as any)?.papel ?? 'cliente'
      const papel = typeof papelRaw === 'string' ? papelRaw : papelRaw?.codigo ?? 'cliente'
      const resolvedUser: UserPerfil = perfil
        ? {
            id: perfil.id,
            nome: perfil.nome,
            email: perfil.email,
            telefone: perfil.telefone ?? '',
            papel,
            ativo: perfil.ativo ?? true,
          }
        : (getStoredUser<UserPerfil>() ?? {
            id: 'tmp',
            nome: '',
            email: perfil?.email ?? '',
            telefone: '',
            papel,
            ativo: true,
          }) as UserPerfil
      setUser(resolvedUser)
      return resolvedUser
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

  const refresh = useCallback(async ()=>{
     if (refreshInflight.current) return refreshInflight.current
     const task = (async () => {
        const tokens = await authService.refresh()
        return auxiliarPerf(tokens,"")
     })()
     refreshInflight.current = task
     try {
       return await task
     } catch (err) {
       // Sessão inválida: limpa tudo para o guard redirecionar a /auth
       // uma única vez em vez de ficar em loop de refresh.
       clearTokens()
       setUserState(null)
       throw err
     } finally {
       refreshInflight.current = null
     }
  },[auxiliarPerf])

  // NOTA: não usa setLoading aqui — a versão anterior fazia
  // setLoading(res) onde res:boolean, corrompendo o estado de loading
  // global e prendendo o ProtectedRoute no spinner de 8s.
  const verifyAcess = useCallback( async ()=> {
    const res=await authService.allowMasterSing()
    return res
  },[])

  const masterSing = useCallback(async (data: string) => {
    setLoading(true)
    try {
      const created = await authService.masterSing(data)
      setTokens(created)
      return created
    } finally {
      setLoading(false)
    }
  }, [])

  const registerUondo = useCallback(async (data: UondoCreateAccount) => {
    setLoading(true)
    try {
      const created = await authService.singUpAuth(data)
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
      loginWithGoogle,
      register,
      masterSing,
      verifyAcess,
      refresh,
      registerUondo,
      logout,
      setUser,
    }),
    [user, loading, initializing, login, loginWithGoogle, register,masterSing,verifyAcess,refresh,registerUondo, logout, setUser]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
