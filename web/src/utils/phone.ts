const PHONE_REGEX_STRICT = /^(\+244)?[92]\d{8}$/

export function isPhoneValid(v: string) {
  const digits = v.replace(/\D/g, '')
  const normalized = digits.startsWith('244') ? digits.slice(3) : digits
  if (normalized.length === 0) return true // vazio deixa required nativo cuidar
  return PHONE_REGEX_STRICT.test(normalized) || /^\+?[0-9\s\-\(\)]{9,20}$/.test(v)
}
export function phoneHint(v: string) {
  if (!v) return ''
  const digits = v.replace(/\D/g, '')
  const normalized = digits.startsWith('244') ? digits.slice(3) : digits
  if (PHONE_REGEX_STRICT.test(normalized)) return ''
  if (normalized.length > 0 && normalized.length < 9) return 'Número curto — ex: +244 923 000 000'
  if (normalized.length === 9 && !/^[92]/.test(normalized)) return 'Em Angola móveis começam com 9 e fixos com 2'
  return 'Formato livre aceite — confirme se está correto'
}
