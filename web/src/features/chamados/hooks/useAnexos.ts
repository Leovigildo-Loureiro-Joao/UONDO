import { useState, useCallback } from 'react'

/**
 * Application layer - gere lista de anexos com deduplicação.
 * Isola regra de ficheiros da View.
 */
export function useAnexos() {
  const [files, setFiles] = useState<File[]>([])
  const [isDragging, setIsDragging] = useState(false)

  const addFiles = useCallback((newFiles: FileList | File[]) => {
    const arr = Array.from(newFiles)
    setFiles((prev) => {
      const map = new Map(prev.map((f) => [`${f.name}-${f.size}`, f]))
      arr.forEach((f) => map.set(`${f.name}-${f.size}`, f))
      return Array.from(map.values())
    })
  }, [])

  const removeFile = useCallback((idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx))
  }, [])

  const clearFiles = useCallback(() => {
    setFiles([])
  }, [])

  return {
    files,
    isDragging,
    setIsDragging,
    addFiles,
    removeFile,
    clearFiles,
    setFiles,
  }
}
