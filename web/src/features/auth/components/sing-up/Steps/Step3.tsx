import FormField from "../../../../../components/FormField"
import type { Step } from "./type"

export const Step3 = ({ form }: Step) => {
  const {
    register,
    formState: { errors },
  } = form

  return (
    <div className="flex flex-col gap-4 justify-center w-full items-center">
      <FormField
        labelText="Senha"
        type="password"
        placeholder="Digite sua senha"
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
        <p className="w-full text-xs leading-relaxed text-steel/60 -mt-1">Use 8+ caracteres com letras e números para maior segurança.</p>
      )}
    </div>
  )
}
