import FormField from "@/components/FormField"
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
        labelText="Cargo"
        type="text"
        placeholder="Cargo a desempenhar"
        required
        autoComplete="organization"
        error={errors.cargo?.message}
        aria-invalid={!!errors.cargo}
        {...register("cargo")}
      />
      
    </div>
  )
}
