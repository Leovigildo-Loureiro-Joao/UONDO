import FormField from "../../../../../components/FormField"
import type { Step } from "./type"

export const Step3=({chooseField,setFormData,chooseValue,attemptedFields,getFieldError}:Step)=>{
    const senhaFields = [
        { name: 'senha', label: 'Senha', type: 'password', placeholder: 'Digite sua senha' },
        { name: 'comfSenha', label: 'Confirmar senha', type: 'password', placeholder: 'Confirme a sua senha' },
    ]
      return<>
            <div className="flex flex-col gap-4 justify-center w-full items-center">
                {senhaFields.map((field) =>{
                    const error = attemptedFields?.has(field.name) ? getFieldError?.(field.name) : undefined
                    return (
                    <FormField
                        key={field.name}
                        onChange={(e)=>setFormData(chooseField(field.name,e)!)}
                        labelText={field.label}
                        value={chooseValue(field.name)}
                        type={field.type}
                        name={field.name}
                        placeholder={field.placeholder}
                        className="w-full"
                        required
                        autoComplete="new-password"
                        error={error}
                        aria-invalid={!!error}
                    />
                )
                } )}
                {!attemptedFields?.has('senha') && !attemptedFields?.has('comfSenha') && (
                <p className="w-full text-xs leading-relaxed text-steel/60 -mt-1">
                  Use 8+ caracteres com letras e números para maior segurança.
                </p>
                )}
            </div>
        </>
}