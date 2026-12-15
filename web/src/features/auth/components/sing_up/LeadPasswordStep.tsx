import FormField from "@/components/FormField"
import type { UseFormReturn } from "react-hook-form"
import type { RegisterFormData } from "@/features/auth/schemas/auth.schema"

type Props = {
  form: UseFormReturn<RegisterFormData>
  leadInfo?: { nomeResponsavel?: string; empresa?: string; contacto?: string; email?: string } | null
}

export const LeadPasswordStep = ({ form, leadInfo }: Props) => {
  const { register, formState: { errors } } = form
  const nome = leadInfo?.nomeResponsavel ?? form.watch("nome") ?? ""
  const empresa = leadInfo?.empresa ?? form.watch("empresa") ?? ""
  const email = leadInfo?.email ?? form.watch("email") ?? ""
  const telefone = leadInfo?.contacto ?? form.watch("telefone") ?? ""

  return (
    <div className="flex flex-col gap-5 w-full">
      <div className="rounded-xl border border-sage/30 bg-offwhite p-4 space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-steel">Seus dados já preenchidos</p>
        <div className="grid grid-cols-1 gap-1.5 text-sm">
          <p><span className="font-semibold text-ink">Nome:</span> <span className="text-steel">{nome || "—"}</span></p>
          <p><span className="font-semibold text-ink">Empresa:</span> <span className="text-steel">{empresa || "—"}</span></p>
          <p><span className="font-semibold text-ink">E-mail:</span> <span className="text-steel">{email || "—"}</span></p>
          <p><span className="font-semibold text-ink">Telefone:</span> <span className="text-steel">{telefone || "—"}</span></p>
        </div>
        <p className="text-xs text-steel/70">Validamos a partir do seu chamado. Só falta criar sua senha.</p>
      </div>

      <input type="hidden" {...register("nome")} />
      <input type="hidden" {...register("empresa")} />
      <input type="hidden" {...register("email")} />
      <input type="hidden" {...register("telefone")} />

      <FormField
        labelText="Senha"
        type="password"
        placeholder="Crie sua senha"
        required
        autoComplete="new-password"
        error={errors.senha?.message}
        aria-invalid={!!errors.senha}
        {...register("senha")}
      />
      <FormField
        labelText="Confirmar senha"
        type="password"
        placeholder="Confirme a sua senha"
        required
        autoComplete="new-password"
        error={errors.comfSenha?.message}
        aria-invalid={!!errors.comfSenha}
        {...register("comfSenha")}
      />
      {!errors.senha && !errors.comfSenha && (
        <p className="text-xs leading-relaxed text-steel/60 -mt-1">Use 8+ caracteres. Após criar, fará login automaticamente.</p>
      )}
    </div>
  )
}
