import FormField from "../../../../../components/FormField"
import type { Step } from "./type"

export const Step3=({chooseField,setFormData,chooseValue}:Step)=>{
    const senhaFields = [
        { name: 'senha', label: 'Senha', type: 'password', placeholder: 'Degite sua senha' },
        { name: 'comfirm', label: 'Comfirmar senha', type: 'password', placeholder: 'Confirme a sua senha' },
    ]
     return<>
            <div className="flex flex-col gap-4 justify-center w-full items-center">
                {senhaFields.map((field) =>{
                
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
                    />
                )
                } )}
            </div>
        </>
}