import { useState, useCallback } from 'react'

const CACHE_KEY = 'uondo_solicitante_cache'

function loadCacheFromStorage(): Record<string, string> {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveCacheToStorage(data: Record<string, string>) {
  localStorage.setItem(CACHE_KEY, JSON.stringify(data))
}

/**
 * Application layer - gere cache do solicitante (localStorage).
 * Isola regra de persistência local da View.
 */
export function useSolicitanteCache() {
  const [cached, setCached] = useState<Record<string, string>>(() => loadCacheFromStorage())
  const [hasCache, setHasCache] = useState(() => Object.keys(loadCacheFromStorage()).length > 0)
  const [telefone, setTelefone] = useState(() => loadCacheFromStorage().telefone ?? '')

  const saveCache = useCallback((data: Record<string, string>) => {
    saveCacheToStorage(data)
    setCached(data)
    setHasCache(Object.keys(data).length > 0)
    if (data.telefone) setTelefone(data.telefone)
  }, [])

  const clearCache = useCallback(() => {
    localStorage.removeItem(CACHE_KEY)
    setCached({})
    setHasCache(false)
    setTelefone('')
  }, [])

  const loadCache = useCallback(() => {
    const data = loadCacheFromStorage()
    if (Object.keys(data).length > 0) {
      setCached(data)
      setHasCache(true)
      if (data.telefone) setTelefone(data.telefone)
    }
    return data
  }, [])

  return {
    cached,
    hasCache,
    telefone,
    setTelefone,
    saveCache,
    clearCache,
    loadCache,
    setCached,
    setHasCache,
  }
}
