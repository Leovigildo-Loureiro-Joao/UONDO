import { useRef, useState } from "react"
import type { ChamadoAll } from "@/features/chamados/api/type"
import { chamadoService, type AnexoChamado } from "@/features/chamados/api/chamado.service"
import { FiDownload, FiEye, FiFileText, FiTrash2, FiUpload, FiX } from "react-icons/fi"
import { RiFile2Fill, RiImage2Line } from "react-icons/ri"

interface AnexosProps {
  chamado: ChamadoAll
  /** Permite esconder o upload (ex.: papel cliente só vê/baixa). Default: true */
  canUpload?: boolean
  /** Chamado após upload com sucesso — usa para refrescar a linha da tabela */
  onAnexosChange?: (anexos: AnexoChamado[]) => void
}

const isImage = (mime: string) => mime.toLowerCase().includes("image")

async function downloadUrl(url: string, filename: string) {
  // Via blob: força o "Guardar como" mesmo quando a signedUrl é cross-origin
  // (o atributo download do <a> é ignorado nesses casos).
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const blob = await res.blob()
  const objectUrl = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = objectUrl
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(objectUrl), 5000)
}

export const Anexos = ({ chamado, canUpload = true, onAnexosChange }: AnexosProps) => {
  const [anexos, setAnexos] = useState<AnexoChamado[]>(() => chamado?.anexos ?? [])
  const [downloading, setDownloading] = useState<string | null>(null)
  const [pendentes, setPendentes] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const pickFiles = (list: FileList | null) => {
    if (!list) return
    setError(null)
    setPendentes((prev) => {
      const map = new Map(prev.map((f) => [`${f.name}-${f.size}`, f]))
      Array.from(list).forEach((f) => map.set(`${f.name}-${f.size}`, f))
      return Array.from(map.values()).slice(0, 5)
    })
  }

  const handleDownload = async (anexo: AnexoChamado) => {
    setError(null)
    setDownloading(anexo.caminho)
    try {
      await downloadUrl(anexo.caminho, anexo.file)
    } catch {
      // Fallback: abre numa aba nova se o fetch falhar (CORS/rede)
      window.open(anexo.caminho, "_blank", "noopener,noreferrer")
    } finally {
      setDownloading(null)
    }
  }

  const handleUpload = async () => {
    if (!chamado?.id || pendentes.length === 0) return
    setError(null)
    setUploading(true)
    try {
      const resumo = await chamadoService.uploadAnexos(chamado.id, pendentes)
      const merged = [...anexos, ...resumo.uploaded]
      setAnexos(merged)
      setPendentes([])
      onAnexosChange?.(merged)
      if (resumo.failed.length > 0) {
        setError(
          `${resumo.uploaded.length} enviado(s), ${resumo.failed.length} falharam: ` +
          resumo.failed.map((f) => `${f.arquivo} (${f.motivo})`).join('; '),
        )
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Falha no upload")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="w-full max-w-xl">
      <h3 className="p-2 text-xs font-bold uppercase tracking-[0.10em] text-muted">
        Anexos ({anexos.length})
      </h3>

      {error && (
        <p className="mx-2 mb-2 rounded-md bg-red-50 px-3 py-2 text-xs text-red-600">{error}</p>
      )}

      {anexos.length === 0 ? (
        <p className="mx-2 rounded-md border border-dashed border-line px-3 py-6 text-center text-sm text-muted">
          Nenhum ficheiro anexado a este chamado.
        </p>
      ) : (
        <div className="flex flex-wrap gap-3 p-2">
          {anexos.map((anexo) => (
            <figure
              key={`${anexo.file}-${anexo.caminho}`}
              className="relative h-52 w-52 overflow-hidden rounded-md border-2 border-brand-500 p-2"
            >
              <div className="absolute left-0 top-0 w-fit bg-brand-500 p-2 text-2xl text-white">
                {isImage(anexo.mimeType) ? <RiImage2Line /> : <RiFile2Fill />}
              </div>
              {isImage(anexo.mimeType) ? (
                <img src={anexo.caminho} alt={anexo.file} loading="lazy" className="h-32 w-48 object-cover" />
              ) : (
                <div className="flex h-32 w-full flex-col items-center justify-center gap-2 p-3 text-steel">
                  <FiFileText size={28} />
                  <span className="line-clamp-2 px-1 text-center text-xs">{anexo.file}</span>
                </div>
              )}
              <figcaption className="mt-1 truncate px-1 text-xs text-muted" title={anexo.file}>
                {anexo.file}
              </figcaption>
              <div className="mt-1 flex items-center justify-center gap-2">
                <a
                  href={anexo.caminho}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Ver"
                  className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink"
                >
                  <FiEye size={16} />
                </a>
                <button
                  type="button"
                  onClick={() => void handleDownload(anexo)}
                  disabled={downloading === anexo.caminho}
                  title="Baixar"
                  className="rounded-full p-1.5 text-muted hover:bg-brand-50 hover:text-ink disabled:opacity-50"
                >
                  <FiDownload size={16} />
                </button>
              </div>
            </figure>
          ))}
        </div>
      )}

      {canUpload && (
        <div className="mx-2 mt-2 rounded-md border border-line p-3">
          <input
            ref={inputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => {
              pickFiles(e.target.files)
              e.target.value = ""
            }}
          />
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-ink">Adicionar do PC (máx. 5, 5MB cada)</p>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex items-center gap-1 rounded-lg border border-line px-3 py-1 text-xs font-semibold text-ink hover:bg-brand-50"
            >
              <FiUpload size={14} /> Escolher
            </button>
          </div>

          {pendentes.length > 0 && (
            <ul className="mt-2 space-y-1">
              {pendentes.map((f) => (
                <li
                  key={`${f.name}-${f.size}`}
                  className="flex items-center justify-between gap-2 rounded bg-brand-50/60 px-2 py-1 text-xs"
                >
                  <span className="truncate">{f.name} • {(f.size / 1024).toFixed(0)} KB</span>
                  <button
                    type="button"
                    onClick={() => setPendentes((prev) => prev.filter((p) => p !== f))}
                    title="Remover"
                    className="p-1 text-muted hover:text-red-600"
                  >
                    {uploading ? <FiTrash2 size={14} className="opacity-40" /> : <FiX size={14} />}
                  </button>
                </li>
              ))}
            </ul>
          )}

          <button
            type="button"
            onClick={() => void handleUpload()}
            disabled={pendentes.length === 0 || uploading}
            className="mt-2 w-full rounded-lg bg-brand-500 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700 disabled:opacity-50"
          >
            {uploading ? "A enviar..." : `Enviar ${pendentes.length > 0 ? `(${pendentes.length})` : ""}`}
          </button>
        </div>
      )}
    </div>
  )
}
