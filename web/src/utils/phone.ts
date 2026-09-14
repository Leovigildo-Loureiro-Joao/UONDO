const PHONE_REGEX_STRICT = /^[92]\d{8}$/

export function normalizePhone(v: string): string {
  const digits = v.replace(/\D/g, '')
  return digits.startsWith('244') ? digits.slice(3) : digits
}

export function isPhoneValid(v: string): boolean {
  if (!v || typeof v !== 'string') return false
  const trimmed = v.trim()
  if (!trimmed) return false
  const digits = trimmed.replace(/\D/g, '')
  const normalized = digits.startsWith('244') ? digits.slice(3) : digits
  // exige exactamente 9 dígitos após código do país
  if (normalized.length !== 9) return false
  return PHONE_REGEX_STRICT.test(normalized)
}

export function phoneHint(v: string): string {
  if (!v) return 'Telefone obrigatório — ex: +244 923 000 000'
  const digits = v.replace(/\D/g, '')
  const normalized = digits.startsWith('244') ? digits.slice(3) : digits
  if (!v.trim()) return 'Telefone obrigatório'
  if (normalized.length === 0) return 'Informe o número — ex: +244 923 000 000'
  if (normalized.length < 9) return `Faltam ${9 - normalized.length} dígitos — ex: +244 923 000 000`
  if (normalized.length > 9) return 'Número longo demais — use 9 dígitos após +244'
  if (!/^[92]/.test(normalized)) return 'Em Angola móveis começam com 9 e fixos com 2'
  if (!PHONE_REGEX_STRICT.test(normalized)) return 'Número inválido — ex: +244 923 000 000'
  return ''
}
