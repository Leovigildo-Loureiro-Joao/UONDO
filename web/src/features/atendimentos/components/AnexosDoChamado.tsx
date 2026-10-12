import { useEffect, useState } from "react"
import { FiDownload, FiEye, FiFileText } from "react-icons/fi"
import { RiFile2Fill, RiImage2Line } from "react-icons/ri"
import { chamadoService, type AnexoChamado } from "@/features/chamados/api/chamado.service"

const isImage = (mime: string) => (mime ?? "").toLowerCase().includes("image")

async function downloadUrl(url: string, filename: string) {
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

// Leitura apenas — o técnico vê/baixa os anexos do chamado, sem upload.
export const AnexosDoChamado = ({ chamadoId }: { chamadoId?: string | null }) => {
  const [anexos, setAnexos] = useState<AnexoChamado[]>([])
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  const [downloading, setDownloading] = useState<string | null>(null)

  useEffect(() => {
    if (!chamadoId) return
    let cancelled = false
    setLoading(true)
    setErro(null)
    chamadoService
      .listarAnexos(chamadoId)
      .then((lista) => {
        if (!cancelled) setAnexos(lista ?? [])
      })
      .catch(() => {
        if (!cancelled) setErro("Não foi possível carregar os anexos.")
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [chamadoId])

  if (!chamadoId) return null

  const handleDownload = async (anexo: AnexoChamado) => {
    setDownloading(anexo.caminho)
    try {
      await downloadUrl(anexo.caminho, anexo.file)
    } catch {
      window.open(anexo.caminho, "_blank", "noopener,noreferrer")
    } finally {
      setDownloading(null)
    }
  }

  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.10em] text-muted">
        Anexos do chamado ({loading ? "…" : anexos.length})
      </p>
      {erro && (
        <p className="mt-1 rounded-md bg-red-50 px-3 py-2 text-xs text-red-600">{erro}</p>
      )}
      {!loading && !erro && anexos.length === 0 && (
        <p className="mt-1 rounded-md border border-dashed border-line px-3 py-4 text-center text-sm text-muted">
          Nenhum ficheiro anexado a este chamado.
        </p>
      )}
      {anexos.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-3">
          {anexos.map((anexo) => (
            <figure
              key={`${anexo.file}-${anexo.caminho}`}
              className="w-40 overflow-hidden rounded-md border border-line bg-white p-2"
            >
              <div className="flex h-20 items-center justify-center bg-brand-50/60 text-steel">
                {isImage(anexo.mimeType) ? (
                  <img src={anexo.caminho} alt={anexo.file} loading="lazy" className="h-full w-full object-cover" />
                ) : (
                  <span className="flex flex-col items-center gap-1 p-2">
                    {anexo.mimeType?.includes("image") ? <RiImage2Line size={22} /> : <RiFile2Fill size={22} />}
                    <FiFileText size={16} />
                  </span>
                )}
              </div>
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
    </div>
  )
}
