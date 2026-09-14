import FormField from "../../../../../components/FormField"
import type { Step } from "./type"

export const Step1=({chooseField,setFormData,chooseValue,attemptedFields,getFieldError}:Step)=>{
    const marcaFields = [
      { name: 'nome', label: 'Nome completo', type: 'text', placeholder: 'Digite seu nome completo' },
      { name: 'empresa', label: 'Empresa', type: 'text', placeholder: 'Nome da empresa' },
  ]
     return <>
            <div className="flex flex-col gap-4 justify-center w-full items-center">
                {marcaFields.map((field) => {
                    const error = attemptedFields?.has(field.name) ? getFieldError?.(field.name) : undefined
                    return (
                    <FormField
                        onChange={(e)=>setFormData(chooseField(field.name,e)!)}
                        key={field.name}
                        value={chooseValue(field.name)}
                        labelText={field.label}
                        type={field.type}
                        name={field.name}
                        placeholder={field.placeholder}
                        className="w-full"
                        required
                        autoComplete={field.name === 'nome' ? 'name' : 'organization'}
                        error={error}
                        aria-invalid={!!error}
                    />
                    )
                })}
            </div>
        </>
}