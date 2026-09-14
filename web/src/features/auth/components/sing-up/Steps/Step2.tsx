import { useState } from "react"
import FormField from "../../../../../components/FormField"
import { isPhoneValid, phoneHint } from "../../../../../utils/phone"
import type { Step } from "./type"

export const Step2=({chooseField,setFormData,chooseValue,attemptedFields,getFieldError}:Step)=>{
    const contactosFields = [
        { name: 'email', label: 'Email', type: 'email', placeholder: 'Digite seu email' },
    ]
    const [telefoneTouched, setTelefoneTouched] = useState(false)

    const telValue = (chooseValue("telefone") || '') as string
    const telAttempted = attemptedFields?.has('telefone')
    const telInlineError = (telAttempted || telefoneTouched) ? getFieldError?.('telefone') : undefined
    const showTelError = !!telInlineError

    return<>
        <div className="flex flex-col gap-4 justify-center w-full items-center">
            {contactosFields.map((field) => {
                const error = attemptedFields?.has(field.name) ? getFieldError?.(field.name) : undefined
                return (
                <FormField
                    key={field.name}
                    value={chooseValue(field.name)}
                    onChange={(e)=>setFormData(chooseField(field.name,e)!)}
                    labelText={field.label}
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    className="w-full"
                    required
                    autoComplete="email"
                    error={error}
                    aria-invalid={!!error}
                />
                )
            })}
            <div className="flex flex-col gap-2 flex-1 min-w-[180px] w-full">
                <label className="text-sm font-semibold text-ink">
                Telefone <span className="text-red-500">*</span>
                </label>
                <input
                type="tel"
                name="telefone"
                placeholder="+244 923 000 000"
                required
                inputMode="tel"
                autoComplete="tel"
                value={telValue}
                onChange={(e) => setFormData(chooseField("telefone",e)!)}
                onBlur={() => setTelefoneTouched(true)}
                aria-invalid={showTelError ? true : undefined}
                aria-describedby="telefone-hint"
                className={`w-full rounded-lg border bg-white px-4 py-3 text-sm text-ink placeholder:text-steel/60 transition-all outline-none ${showTelError
                            ? 'border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' :
                            'border-line hover:border-sage focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'}`}
                />
                <span id="telefone-hint" className={`text-xs ${showTelError ? 'text-red-600 font-medium' : 'text-muted'}`}>
                    {showTelError ? (getFieldError?.('telefone') || phoneHint(telValue)) : 'Obrigatório · 9 dígitos · Ex: 923 000 000 ou +244 923 000 000'}
                </span>
            </div>
        </div>
    </>  
}