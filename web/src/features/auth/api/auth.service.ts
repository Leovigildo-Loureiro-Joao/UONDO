import { apiWithAuth, apiWithOutAuth, setTokens } from '@/services/connerct'
import type { ClienteCreateAccount, UondoCreateAccount, UondoCreateAccountMember, UserPerfil, UserPerfilAcess } from './types'

type Tokens = { acessToken: string; refreshToken: string,papel:string }

export const authService = {

  async singIn(data: { email: string; password: string }): Promise<Tokens> {
    const res = await apiWithOutAuth<Tokens>('/auth/sing_in', {
      method: 'POST',
      body: JSON.stringify({ email: data.email, password: data.password }),
    })
    setTokens(res)
    return res
  },

  async singUp(data: ClienteCreateAccount & { papel?: string; cargo?: string | null }): Promise<UserPerfil> {
    const payload = {
      nome: data.nome,
      email: data.email,
      password: data.senha,
      telefone: data.telefone,
      papel: data.papel ?? 'cliente',
      cargo: data.cargo ?? null,
    }
    const user = await apiWithOutAuth<UserPerfil>('/auth/sing_up', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
    return user
  },async singUpAuth(data: UondoCreateAccount|UondoCreateAccountMember): Promise<UserPerfilAcess> {
    const payload = {
      nome: data.nome,
      email: data.email,
      password: data.senha,
      telefone: data.telefone,
      papel: data.papel,
      cargo: data.cargo,
    }
    const user = await apiWithAuth<UserPerfilAcess>('/auth/sing_up', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
    return user
  },
  async allowMasterSing():Promise<boolean>{
    const user = await apiWithOutAuth<{"acess":boolean}>('/auth/allow_master_sing', {
      method: 'GET'
    })
    return user.acess
  },
  async masterSing(data: string): Promise<{"acessToken":string}> {
    const payload = {
      key: data,
    }
    const user = await apiWithOutAuth<{"acessToken":string}>('/auth/master_sing_up', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
    return user
  },

  async refresh(): Promise<Tokens> {
    const refreshToken = localStorage.getItem('uondo_refreshToken')
    if (!refreshToken) throw new Error('Sem refresh token')
    const res = await apiWithAuth<Tokens>('/auth/refresh', {
      method: 'POST',
      headers: { Authorization: `Bearer ${refreshToken}` },
    })
    setTokens(res)
    return res
  },

  async googleLogin(idToken: string): Promise<Tokens> {
    const res = await apiWithOutAuth<Tokens>('/auth/google', {
      method: 'POST',
      body: JSON.stringify({ id_token: idToken }),
    })
    setTokens(res)
    return res
  },

  async linkGoogle(data: { id_token: string; email: string }): Promise<void> {
    await apiWithOutAuth('/auth/link-google', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },

  async findById(_id: string): Promise<{ data: string; error: string }> {
    return { data: 'vazio', error: 'erro' }
  },
}
