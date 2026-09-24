
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333'

// ── token helpers ───────────────────────────────────────────────
export const TOKEN_KEYS = {
  access: 'uondo_acessToken',
  refresh: 'uondo_refreshToken',
  user: 'uondo_user',
} as const


export type Tokens = { acessToken: string; refreshToken: string,papel?:string }

export function getAccessToken(): string | null {
  return localStorage.getItem(TOKEN_KEYS.access)
}

export function getRefreshToken(): string | null {
  return localStorage.getItem(TOKEN_KEYS.refresh)
}

export function setTokens(tokens: { acessToken?: string; refreshToken?: string; accessToken?: string }) {
  const access = tokens.acessToken ?? tokens.accessToken
  if (access) localStorage.setItem(TOKEN_KEYS.access, access)
  if (tokens.refreshToken) localStorage.setItem(TOKEN_KEYS.refresh, tokens.refreshToken)
}

export function clearTokens() {
  localStorage.removeItem(TOKEN_KEYS.access)
  localStorage.removeItem(TOKEN_KEYS.refresh)
  localStorage.removeItem(TOKEN_KEYS.user)
}

export function getStoredUser<T>(): T | null {
  try {
    const raw = localStorage.getItem(TOKEN_KEYS.user)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

export function setStoredUser(user: unknown) {
  localStorage.setItem(TOKEN_KEYS.user, JSON.stringify(user))
}

// ── fetch wrappers ──────────────────────────────────────────────
export async function apiWithOutAuth<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    credentials: 'include',
  })

  if (!response.ok) {
    const body = await response.text().catch(() => '')
    throw new Error(body || `HTTP ${response.status}`)
  }

  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}

export async function apiWithAuth<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const token = getAccessToken() || ""
   var response = await apiFetchAuth(endpoint,token,options)

  if (!response.ok) {
    var body = await response.text().catch(() => '')
    if(body.includes("taken")||response.status === 401){
        response=await refresh(endpoint,options)
        body = await response.text().catch(() => '')
    }
    // 401 -> limpa sessão para forçar relogin
    if (response.status === 401) clearTokens()
    throw new Error(body || `HTTP ${response.status}`)
  }

  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}


async function refresh(endpoint: string, options?: RequestInit) {
    const refreshToken = localStorage.getItem('uondo_refreshToken')
    if (!refreshToken) throw new Error('Sem refresh token')

    const response = await apiFetchAuth('/auth/refresh',refreshToken,{
      method:"POST"
    })

    const res = response.json() as Promise<Tokens>
    setTokens(await res)
    const token = getAccessToken() || ""
    if (response.status === 401) clearTokens()

    return await apiFetchAuth(endpoint,token,options)
}



async function apiFetchAuth(endpoint: string, token:string,options?: RequestInit) {
  return await fetch(`${API_URL}${endpoint}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options?.headers,
    },
  })
}



