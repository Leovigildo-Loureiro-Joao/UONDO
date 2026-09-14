import { useState } from "react";
import type { UserPerfil } from "../api/types";
import { apiWithOutAuth } from "../../../services/connerct";

export function useAuth() {
  const [user, setUser] = useState<UserPerfil | null>(null)
  const [loading,setLoading]=useState(false)
  const login = async (email: string, password: string) => {
    setLoading(true)
    const res = await apiWithOutAuth<{ user: UserPerfil; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
    localStorage.setItem('token', res.token)
    setUser(res.user)
    setLoading(false)
  }

  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
  }

  return { user, login, loading,logout, isAuthenticated: !!user }
}