import FormField from "@/components/FormField"
import type { Step } from "./type"
import { useEffect } from "react"
import { useTiposCliente } from "@/hooks/useTiposCliente"

export const Step1 = ({ form }: Step) => {
  const {
    register,
    formState: { errors },
  } = form

  const { tiposCliente, carregarTipos } = useTiposCliente()

  useEffect(() => {
    carregarTipos()
  }, [carregarTipos])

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

      <FormField as="select" labelText="Em que tipo de utilizador te encaixas"
        error={errors.tipoCliente?.message}
        aria-invalid={!!errors.tipoCliente} 
        name="papel" 
        defaultValue={"administrador"}
        autoComplete="papel"
        required>
          <option value="">Selecione um tipo</option>
          {tiposCliente.filter((t)=> !t.codigo.includes("uondo")).map((tipo) => (
            <option key={tipo.codigo} value={tipo.codigo}>
              {tipo.nome}
            </option>
          ))}
        </FormField>

    </div>
  )
}
