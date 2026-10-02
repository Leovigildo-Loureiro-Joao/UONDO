import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { ArrowLeftIcon, CheckIcon } from "@heroicons/react/24/outline"
import type { UserPerfilAcess } from "@/features/auth/api/types"
import { configurationService } from "../../api/configuration.service"
import { useTecnicoEspecialidades } from "../../hooks/useTecnicoEspecialidades"
import { EspecialidadesTecnico } from "../../components/configuracao-admin/usuario/EspecialidadesTecnico"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PAPEIS = ["administrador", "tecnico", "operador", "cliente"] as const

type DadosForm = {
  nome: string
  email: string
  telefone: string
  cargo: string
  papel: string
  ativo: string
}

const inputCls =
  "w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-ink outline-none focus:border-brand-500"
const labelCls = "block text-sm font-semibold text-ink"

function Campo({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className={labelCls}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="mt-1">{children}</div>
    </div>
  )
}

/**
 * Página de criar/editar usuário em 3 passos:
 * 1 Dados → 2 Especialidades (só técnico) → 3 Revisão.
 * Criar: sem state. Editar: navigate(..., { state: { usuario } }).
 * O modal (ModalUser) fica só para edição rápida de dados básicos.
 */
export default function NovoUsuarioPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const state = (location.state as { usuario?: UserPerfilAcess; passoInicial?: number } | null)
  const editando = state?.usuario
  const isEdit = !!editando?.id

  const [passo, setPasso] = useState(() => {
    const p = state?.passoInicial ?? 0
    return p >= 0 && p <= 2 ? p : 0
  })
  const [dados, setDados] = useState<DadosForm>({
    nome: editando?.nome ?? "",
    email: editando?.email ?? "",
    telefone: editando?.telefone ?? "",
    cargo: editando?.cargo ?? "",
    papel: (editando?.papel ?? "tecnico").toLowerCase(),
    ativo: editando?.ativo ?? "ativo",
  })
  const [erro, setErro] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const esp = useTecnicoEspecialidades()
  const [espPronto, setEspPronto] = useState(false)
  const isTecnico = dados.papel === "tecnico"

  // Garante ligações carregadas (pré-preencher na edição)
  const garantirLigacoes = () => {
    if (isEdit && editando?.id && !espPronto) {
      setEspPronto(true)
      esp.reset(editando.capacidadeMax ?? 5)
      void esp.carregarLigacoes(editando.id)
    }
  }

  // Pré-preenche ao abrir direto numa aba (ex.: botão Especialidades
  // da tabela entra no passo 1). O espPronto evita recarregar.
  useEffect(() => {
    if ((state?.passoInicial ?? 0) >= 1) garantirLigacoes()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Pré-preenche ligações uma vez, ao entrar no passo 2 em modo edição
  const irParaEspecialidades = () => {
    garantirLigacoes()
    setPasso(1)
  }

  const set = (k: keyof DadosForm) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setDados((d) => ({ ...d, [k]: e.target.value }))
    setErro(null)
  }

  const validarDados = (): boolean => {
    if (!dados.nome.trim()) return fail("Informe o nome")
    if (!EMAIL_RE.test(dados.email.trim())) return fail("Informe um email válido")
    if (!dados.telefone.trim()) return fail("Informe o telefone")
    if (!PAPEIS.includes(dados.papel as (typeof PAPEIS)[number])) return fail("Selecione o papel")
    return true
  }

  const fail = (msg: string) => {
    setErro(msg)
    return false
  }

  const avancar = () => {
    setErro(null)
    if (passo === 0) {
      if (!validarDados()) return
      if (isTecnico) irParaEspecialidades()
      else setPasso(2)
    } else if (passo === 1) {
      if (esp.servicosCodigos.length === 0) {
        setErro("Selecione pelo menos 1 tipo de serviço que o técnico resolve")
        return
      }
      setPasso(2)
    }
  }

  const voltarLista = () => navigate("../configuracoes?secao=usuarios")

  const submeter = async () => {
    setErro(null)
    setSubmitting(true)
    try {
      if (isEdit && editando) {
        await configurationService.editUser({
          ...editando,
          ...dados,
          ...(isTecnico
            ? {
                servicosCodigos: esp.servicosCodigos,
                categoriasCodigos: esp.categoriasCodigos,
                capacidadeMax: esp.capacidadeMax,
              }
            : {}),
        })
      } else {
        await configurationService.addUser({
          nome: dados.nome.trim(),
          email: dados.email.trim(),
          telefone: dados.telefone.trim(),
          cargo: dados.cargo.trim(),
          papel: dados.papel,
          ativo: dados.ativo === "ativo",
          senha: "00000000",
          comfSenha: "00000000",
          ...(isTecnico
            ? {
                servicosCodigos: esp.servicosCodigos,
                categoriasCodigos: esp.categoriasCodigos,
                capacidadeMax: esp.capacidadeMax,
              }
            : {}),
        })
      }
      voltarLista()
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Falha ao gravar usuário")
    } finally {
      setSubmitting(false)
    }
  }

  const passos = isTecnico ? ["Dados", "Especialidades", "Revisão"] : ["Dados", "Revisão"]
  const passoVisivel = !isTecnico && passo === 2 ? 1 : passo

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <button
        onClick={voltarLista}
        className="flex items-center gap-1 text-sm font-semibold text-muted hover:text-ink"
      >
        <ArrowLeftIcon className="h-4 w-4" /> Voltar para usuários
      </button>

      <header>
        <h1 className="font-display text-2xl font-bold text-ink">
          {isEdit ? "Editar usuário" : "Novo usuário"}
        </h1>
        <p className="mt-1 text-muted">
          {isEdit ? "Atualize os dados e as especialidades." : "Cadastre em passos: dados, especialidades e revisão."}
        </p>
      </header>

      {/* Progresso */}
      <ol className="flex items-center gap-2">
        {passos.map((p, i) => (
          <li key={p} className="flex flex-1 items-center gap-2">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                i < passoVisivel
                  ? "bg-brand-500 text-white"
                  : i === passoVisivel
                    ? "border-2 border-brand-500 text-brand-700"
                    : "border border-line text-muted"
              }`}
            >
              {i < passoVisivel ? <CheckIcon className="h-4 w-4" /> : i + 1}
            </span>
            <span className="text-sm font-semibold">{p}</span>
            {i < passos.length - 1 && <span className="mx-1 h-px flex-1 bg-line" />}
          </li>
        ))}
      </ol>

      <section className="rounded-xl border border-line bg-white/75 p-6 shadow-soft">
        {passo === 0 && (
          <div className="grid gap-4 md:grid-cols-2">
            <Campo label="Nome" required>
              <input className={inputCls} value={dados.nome} onChange={set("nome")} placeholder="Nome completo" />
            </Campo>
            <Campo label="Email" required>
              <input type="email" className={inputCls} value={dados.email} onChange={set("email")} placeholder="email@empresa.com" disabled={isEdit} />
            </Campo>
            <Campo label="Telefone" required>
              <input className={inputCls} value={dados.telefone} onChange={set("telefone")} placeholder="+244 923 000 000" />
            </Campo>
            <Campo label="Cargo">
              <input className={inputCls} value={dados.cargo} onChange={set("cargo")} placeholder="Ex.: Eletricista" />
            </Campo>
            <Campo label="Papel" required>
              <select className={inputCls} value={dados.papel} onChange={set("papel")}>
                <option value="administrador">Administrador</option>
                <option value="tecnico">Técnico</option>
                <option value="operador">Operador</option>
                <option value="cliente">Cliente</option>
              </select>
            </Campo>
            <Campo label="Status">
              <select className={inputCls} value={dados.ativo} onChange={set("ativo")}>
                <option value="ativo">Ativo</option>
                <option value="inativo">Inativo</option>
              </select>
            </Campo>
          </div>
        )}

        {passo === 1 && isTecnico && (
          <EspecialidadesTecnico
            servicos={esp.servicos}
            categorias={esp.categorias}
            servicosCodigos={esp.servicosCodigos}
            categoriasCodigos={esp.categoriasCodigos}
            capacidadeMax={esp.capacidadeMax}
            onToggleServico={(c) => esp.toggle(c, esp.servicosCodigos, esp.setServicosCodigos)}
            onToggleCategoria={(c) => esp.toggle(c, esp.categoriasCodigos, esp.setCategoriasCodigos)}
            onCapacidadeChange={esp.setCapacidadeMax}
          />
        )}

        {passo === 2 && (
          <div className="space-y-3">
            <p className="text-base font-bold text-ink">Confirme antes de gravar</p>
            <dl className="divide-y divide-line rounded-lg border border-line">
              {[
                ["Nome", dados.nome],
                ["Email", dados.email],
                ["Telefone", dados.telefone],
                ["Cargo", dados.cargo || "—"],
                ["Papel", dados.papel],
                ["Status", dados.ativo],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-4 py-2 text-sm">
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-semibold text-ink">{v}</dd>
                </div>
              ))}
              {isTecnico && (
                <>
                  <div className="flex justify-between gap-4 px-4 py-2 text-sm">
                    <dt className="text-muted">Serviços</dt>
                    <dd className="text-right font-semibold text-ink">
                      {esp.servicosCodigos.length > 0
                        ? esp.servicos.filter((s) => esp.servicosCodigos.includes(s.codigo)).map((s) => s.nome).join(", ")
                        : "—"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 px-4 py-2 text-sm">
                    <dt className="text-muted">Categorias</dt>
                    <dd className="text-right font-semibold text-ink">
                      {esp.categoriasCodigos.length > 0
                        ? esp.categorias.filter((c) => esp.categoriasCodigos.includes(c.codigo)).map((c) => c.nome).join(", ")
                        : "—"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 px-4 py-2 text-sm">
                    <dt className="text-muted">Capacidade máx.</dt>
                    <dd className="font-semibold text-ink">{esp.capacidadeMax} em simultâneo</dd>
                  </div>
                </>
              )}
            </dl>
          </div>
        )}

        {erro && <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-xs text-red-600">{erro}</p>}

        <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
          <button
            onClick={() => (passo === 0 ? voltarLista() : setPasso(isTecnico ? passo - 1 : 0))}
            className="rounded-lg border border-line px-6 py-2 text-sm font-semibold text-ink hover:bg-brand-50"
          >
            Voltar
          </button>
          {passo < 2 ? (
            <button
              onClick={avancar}
              className="rounded-lg bg-brand-500 px-6 py-2 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Continuar
            </button>
          ) : (
            <button
              onClick={() => void submeter()}
              disabled={submitting}
              className="rounded-lg bg-brand-500 px-6 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
            >
              {submitting ? "A gravar…" : isEdit ? "Salvar alterações" : "Criar usuário"}
            </button>
          )}
        </div>
      </section>
    </div>
  )
}
