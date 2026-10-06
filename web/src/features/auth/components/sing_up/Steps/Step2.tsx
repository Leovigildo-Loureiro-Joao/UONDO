import FormField from "@/components/FormField"
import { phoneHint } from "@/utils/phone"
import type { Step } from "./type"

export const Step2 = ({ form }: Step) => {
  const {
    register,
    watch,
    formState: { errors },
  } = form

  const telValue = watch("telefone") || ""

  const telError = errors.telefone?.message

  return (
    <div className="flex flex-col gap-4 justify-center w-full items-center">
      <FormField
        labelText="Email"
        type="email"
        placeholder="Digite seu email"
        required
        autoComplete="email"
        error={errors.email?.message}
        aria-invalid={!!errors.email}
        {...register("email")}
      />

      <div className="flex flex-col gap-2 flex-1 min-w-[180px] w-full">
        <label className="text-sm font-semibold text-ink">
          Telefone <span className="text-red-500">*</span>
        </label>
        <input
          type="tel"
          placeholder="+244 923 000 000"
          required
          inputMode="tel"
          autoComplete="tel"
          aria-invalid={!!telError}
          aria-describedby="telefone-hint"
          className={`w-full rounded-lg border bg-white px-4 py-3 text-sm text-ink placeholder:text-steel/60 transition-all outline-none ${
            telError
              ? "border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
              : "border-line hover:border-sage focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
          }`}
          {...register("telefone")}
        />
        <span id="telefone-hint" className={`text-xs ${telError ? "text-red-600 font-medium" : "text-muted"}`}>
          {telError ? telError : phoneHint(telValue) || "Obrigatório · 9 dígitos · Ex: 923 000 000 ou +244 923 000 000"}
        </span>
      </div>

      <FormField
        labelText="Localização"
        type="text"
        placeholder="Localização onde trabalha"
        required
        autoComplete="organization"
        error={errors.localizacao?.message}
        aria-invalid={!!errors.empresa}
        {...register("localizacao")}
      />
    </div>
  )
}
