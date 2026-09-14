import { useState } from "react"
import FormField from "../../../../../components/FormField"
import { isPhoneValid, phoneHint } from "../../../../../utils/phone"
import type { Step } from "./type"

export const Step2=({chooseField,setFormData,chooseValue}:Step)=>{
    const contactosFields = [
        { name: 'email', label: 'Email', type: 'email', placeholder: 'Digite seu email' },
    ]
    const [telefoneTouched, setTelefoneTouched] = useState(false)
    return<>
        <div className="flex flex-col gap-4 justify-center w-full items-center">
            {contactosFields.map((field) => (
                <FormField
                    key={field.name}
                    value={chooseValue(field.name)}
                    onChange={(e)=>setFormData(chooseField(field.name,e)!)}
                    labelText={field.label}
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    className="w-full"
                />
            ))}
            <div className="flex flex-col gap-2 flex-1 min-w-[180px] w-full">
                <label className="text-sm font-semibold text-ink">
                Telefone <span className="text-red-500">*</span>
                </label>
                <input
                type="tel"
                name="telefone"
                placeholder="+244 900 000 000"
                required
                inputMode="tel"
                value={chooseValue("telefone")}
                onChange={(e) => setFormData(chooseField("telefone",e)!)}
                onBlur={() => setTelefoneTouched(true)}
                pattern="^\+?[0-9\s\-\(\)]{9,20}$"
                title="Ex: +244 923 000 000 — aceita 9 dígitos (móvel 9xx / fixo 2xx)"
                className={`w-full rounded-lg border bg-white px-4 py-3 text-sm text-ink placeholder:text-steel/60 transition-all outline-none ${telefoneTouched 
                            && chooseValue("telefone") && !isPhoneValid(chooseValue("telefone")) 
                            ? 'border-amber-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20' :
                            'border-line hover:border-sage focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'}`}
                />
                {telefoneTouched && chooseValue("telefone") && !isPhoneValid(chooseValue("telefone")) ? (
                <span className="text-xs text-amber-600">{phoneHint(chooseValue("telefone"))} — vamos aceitar, mas confirme.</span>
                ) : (
                <span className="text-xs text-muted">Aceita +244, espaços e traços. Ex: 923 000 000</span>
                )}
            </div>
        </div>
    </>  
}