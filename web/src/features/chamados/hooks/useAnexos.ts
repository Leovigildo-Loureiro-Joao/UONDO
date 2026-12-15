import { useState, useCallback } from 'react'

export const MAX_ANEXOS = 5
export const MAX_ANEXO_MB = 5
const MAX_BYTES = MAX_ANEXO_MB * 1024 * 1024

/**
 * Application layer - gere lista de anexos com deduplicação e limites
 * do backend (5 ficheiros, 5MB cada). Sem isto, o utilizador escolhia
 * 6+ ficheiros, o multer rejeitava e o erro morria em silêncio.
 */
export function useAnexos() {
  const [files, setFiles] = useState<File[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const addFiles = useCallback((newFiles: FileList | File[]) => {
    const arr = Array.from(newFiles)
    const tooBig = arr.filter((f) => f.size > MAX_BYTES)
    const valid = arr.filter((f) => f.size <= MAX_BYTES)
    setError(
      tooBig.length > 0
        ? `"${tooBig[0].name}" excede ${MAX_ANEXO_MB}MB e foi ignorado`
        : null,
    )
    setFiles((prev) => {
      const map = new Map(prev.map((f) => [`${f.name}-${f.size}`, f]))
      valid.forEach((f) => map.set(`${f.name}-${f.size}`, f))
      const merged = Array.from(map.values())
      if (merged.length > MAX_ANEXOS) {
        setError(`Máximo ${MAX_ANEXOS} ficheiros — os primeiros ${MAX_ANEXOS} foram mantidos`)
        return merged.slice(0, MAX_ANEXOS)
      }
      return merged
    })
  }, [])

  const removeFile = useCallback((idx: number) => {
    setError(null)
    setFiles((prev) => prev.filter((_, i) => i !== idx))
  }, [])

  const clearFiles = useCallback(() => {
    setFiles([])
    setError(null)
  }, [])

  return {
    files,
    isDragging,
    setIsDragging,
    addFiles,
    removeFile,
    clearFiles,
    setFiles,
    error,
  }
}
