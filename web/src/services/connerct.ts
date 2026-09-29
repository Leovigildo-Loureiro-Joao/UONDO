export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333'

// ── token helpers ───────────────────────────────────────────────
export const TOKEN_KEYS = {
  access: 'uondo_acessToken',
  refresh: 'uondo_refreshToken',
  user: 'uondo_user',
} as const



export type Tokens = { acessToken?: string; accessToken?: string; refreshToken: string,papel?:string }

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

// Limpeza atómica: remove tudo de uma vez. A versão anterior exigia
// 2 chamadas (flag "refresh" em localStorage) e o 1º 401 nunca limpava.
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

  if (response.status === 204) return undefined as T

  if (!response.ok) {
    const body = await response.text().catch(() => '')
    throw new Error(body || `HTTP ${response.status}`)
  }

  return response.json() as Promise<T>
}

export async function apiWithAuth<T>(endpoint: string, options?: RequestInit & { _retry?: boolean }): Promise<T> {
  const token = getAccessToken() || ""
  const response = await apiFetchAuth(endpoint,token,options)

  if (response.status === 204) return undefined as T

  if (response.ok) {
    return response.json() as Promise<T>
  }

  // Só tenta refresh UMA vez, apenas em 401 e com refresh token válido.
  // Antes: qualquer erro com substring "taken" disparava refresh sem limite.
  const canRetry = options?._retry !== false && response.status === 401 && !!getRefreshToken()
  if (!canRetry) {
    const body = await response.text().catch(() => '')
    if (response.status === 401) clearTokens()
    throw new Error(body || `HTTP ${response.status}`)
  }

  try {
    await refreshTokens()
  } catch (err) {
    clearTokens()
    throw err instanceof Error ? err : new Error(`HTTP ${response.status}`)
  }

  const retryToken = getAccessToken() || ""
  const retryResponse = await apiFetchAuth(endpoint, retryToken, { ...options, _retry: false })

  if (retryResponse.status === 204) return undefined as T

  if (!retryResponse.ok) {
    const body = await retryResponse.text().catch(() => '')
    if (retryResponse.status === 401) clearTokens()
    throw new Error(body || `HTTP ${retryResponse.status}`)
  }

  return retryResponse.json() as Promise<T>
}


// Troca o refresh token por novos tokens usando fetch cru (NÃO usa
// apiWithAuth — evita a recursão authService.refresh → apiWithAuth →
// refresh → apiFetchAuth que existia antes).
// Lê o body UMA única vez (a versão anterior fazia response.json()
// e depois response.text() → "Body already used").
export async function refreshTokens(): Promise<Tokens> {
    const refreshToken = getRefreshToken()
    if (!refreshToken) throw new Error('Sem refresh token')

    const response = await fetch(`${API_URL}/auth/refresh`, {
      method: "POST",
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${refreshToken}`,
      },
    })

    const body = await response.text().catch(() => '')

    if (!response.ok) {
      throw new Error(body || `HTTP ${response.status}`)
    }

    let tokens: Tokens
    try {
      tokens = JSON.parse(body) as Tokens
    } catch {
      throw new Error('Resposta inválida do servidor ao renovar sessão')
    }

    setTokens(tokens)
    return tokens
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

