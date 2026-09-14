import FormField from "../../../../../components/FormField"
import type { Step } from "./type"

export const Step1 = ({ form }: Step) => {
  const {
    register,
    formState: { errors },
  } = form

  return (
    <div className="flex flex-col gap-4 justify-center w-full items-center">
      <FormField
        labelText="Nome completo"
        type="text"
        placeholder="Digite seu nome completo"
        required
        autoComplete="name"
        error={errors.nome?.message}
        aria-invalid={!!errors.nome}
        {...register("nome")}
      />
      <FormField
        labelText="Empresa"
        type="text"
        placeholder="Nome da empresa"
        required
        autoComplete="organization"
        error={errors.empresa?.message}
        aria-invalid={!!errors.empresa}
        {...register("empresa")}
      />
    </div>
  )
}
