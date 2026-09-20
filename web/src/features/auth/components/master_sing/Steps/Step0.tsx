import FormField from "@/components/FormField"
import type { Step } from "./type"
import { usePapel } from "@/features/auth/hooks/usePapel"
import { useEffect } from "react"

export const Step0 = ({ form }: Step) => {
  const {
    register,
    formState: { errors },
  } = form

  const { papel, carregarTipos } = usePapel()

  useEffect(() => {
    carregarTipos()
  }, [carregarTipos])
  
  return (
    <div className="flex flex-col gap-4 justify-center w-full items-center">
      <FormField
        labelText="UONDO-KEY"
        type="password"
        placeholder="Digite a chave secreta da UONDO"
        required
        autoComplete="key"
        error={errors.key?.message}
        aria-invalid={!!errors.key}
        {...register("key")}
      />
       <FormField as="select" labelText="Qual papel ira desempenhar?"
        error={errors.papel?.message}
        aria-invalid={!!errors.papel} 
        name="papel" 
        disabled
        defaultValue={"administrador"}
        autoComplete="papel"
        required>
          <option value="administrador">Administrador</option>
          {papel.map((tipo) => (
            <option key={tipo.codigo} value={tipo.codigo}>
              {tipo.nome}
            </option>
          ))}
        </FormField>
    </div>
  )
}
