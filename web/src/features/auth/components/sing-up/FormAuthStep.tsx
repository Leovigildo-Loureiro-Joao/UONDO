import  { AnimatePresence, motion, type Variants } from "motion/react"
import { useState } from "react"
import { BiLoader, BiRocket } from "react-icons/bi"
import { FiArrowLeft, FiArrowRight } from "react-icons/fi"
import type { ClienteCreateAccount } from "../../api/types"
import { Step1, Step2, Step3 } from "./Steps"
import { isPhoneValid } from "../../../../utils/phone"
import toast from 'react-hot-toast';
import type { Step } from "./Steps/type"

export const FormAuthStep=({direction,currentStep,totalSteps,updateStep,prevStep}:{direction:number,currentStep:number,totalSteps:number,updateStep:Function,prevStep:any})=>{
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [formData, setFormData] = useState<ClienteCreateAccount>({
        nome: "" ,
        empresa:"" ,
        email: "" ,
        telefone: "+244" ,
        senha:"" ,
        comfSenha:""
    })
    // Animações — suave, sem 3D, só slide + fade
    const stepVariants: Variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 28 : -28,
            opacity: 0,
        }),
        center: {
            x: 0,
            opacity: 1,
            transition: {
                duration: 0.32,
                ease: [0.22, 1, 0.36, 1] as const,
            },
        },
        exit: (direction: number) => ({
            x: direction < 0 ? 28 : -28,
            opacity: 0,
            transition: {
                duration: 0.2,
                ease: [0.4, 0, 1, 1] as const,
            },
        }),
    }

    function chooseField(params:string,e:React.ChangeEvent<HTMLInputElement, HTMLInputElement>) {
      switch (params) {
        case "nome":
            return {...formData,nome:e.target.value}
        case "email":
            return {...formData,email:e.target.value}
        case "empresa":
            return {...formData,empresa:e.target.value}
        case "telefone":
            return {...formData,telefone:e.target.value}
        case "senha":
            return {...formData,senha:e.target.value}
        case "comfSenha":
            return {...formData,comfSenha:e.target.value}
      }
    }

    function chooseValue(params:string) {
      switch (params) {
          case "nome":
            return formData.nome
          case "email":
            return formData.email
          case "empresa":
            return formData.empresa
          case "telefone":
            return formData.telefone
          case "senha":
            return formData.senha
          case "comfSenha":
            return formData.comfSenha
          default :
            return "";
      }
    }
    
    const [attemptedFields, setAttemptedFields] = useState(new Set<string>())


    const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[A-Za-z]{2,}$/

    const validateStep = (step: number): boolean => {
        const failed = new Set(attemptedFields)
        let hasError = false

        const mark = (field: string, message: string) => {
            toast.error(message)
            failed.add(field)
            hasError = true
        }

        switch (step) {
        case 0: {
            const nome = formData.nome.trim()
            const empresa = formData.empresa.trim()
            if (!nome || nome.length < 2) {
                mark('nome', nome ? 'Nome muito curto — informe nome completo' : 'Informe seu nome completo')
            }
            if (!empresa || empresa.length < 2) {
                mark('empresa', 'Informe o nome da empresa')
            }
            if (hasError) {
                setAttemptedFields(failed)
                return false
            }
            return true
        }
        case 1: {
            const telefoneRaw = (formData.telefone || '').trim()
            const emailRaw = (formData.email || '').trim()

            if (!telefoneRaw || !isPhoneValid(telefoneRaw)) {
                const digits = telefoneRaw.replace(/\D/g, '')
                const normalized = digits.startsWith('244') ? digits.slice(3) : digits
                if (!telefoneRaw) mark('telefone', 'Telefone obrigatório — ex: +244 923 000 000')
                else if (normalized.length !== 9) mark('telefone', `Telefone incompleto — 9 dígitos (tem ${normalized.length}) — ex: 923 000 000`)
                else mark('telefone', 'Telefone inválido — móveis 9xx xxx xxx, fixos 2xx xxx xxx')
            }

            if (!emailRaw) {
                mark('email', 'E-mail obrigatório')
            } else if (!EMAIL_REGEX.test(emailRaw)) {
                mark('email', 'E-mail inválido — ex: nome@empresa.com')
            } else if (emailRaw.length > 254) {
                mark('email', 'E-mail muito longo')
            }

            if (hasError) {
                setAttemptedFields(failed)
                return false
            }
            return true
        }
        case 2: {
            const senha = formData.senha || ''
            const comf = formData.comfSenha || ''
            if (!senha) {
                mark('senha', 'Informe a sua senha')
            } else if (senha.length < 8) {
                mark('senha', 'Senha muito curta — mínimo 8 caracteres')
            }
            if (!comf) {
                mark('comfSenha', 'Confirme a sua senha')
            } else if (comf !== senha) {
                mark('comfSenha', 'As senhas não coincidem')
            }
            if (hasError) {
                setAttemptedFields(failed)
                return false
            }
            return true
        }
        default:
            return true
        }
    }

    const getFieldError = (field: string): string | undefined => {
        switch (field) {
            case 'nome': {
                const v = (formData.nome || '').trim()
                if (!v) return 'Informe seu nome completo'
                if (v.length < 2) return 'Nome muito curto'
                if (v.length < 4) return 'Informe nome e sobrenome'
                return undefined
            }
            case 'empresa': {
                const v = (formData.empresa || '').trim()
                if (!v) return 'Informe o nome da empresa'
                if (v.length < 2) return 'Nome da empresa muito curto'
                return undefined
            }
            case 'telefone': {
                const v = (formData.telefone || '').trim()
                if (!v) return 'Telefone obrigatório — ex: +244 923 000 000'
                if (!isPhoneValid(v)) {
                    const digits = v.replace(/\D/g, '')
                    const normalized = digits.startsWith('244') ? digits.slice(3) : digits
                    if (normalized.length !== 9) return `Telefone incompleto — 9 dígitos (tem ${normalized.length})`
                    return 'Telefone inválido — use 9xx xxx xxx ou 2xx xxx xxx'
                }
                return undefined
            }
            case 'email': {
                const v = (formData.email || '').trim()
                if (!v) return 'E-mail obrigatório'
                if (!EMAIL_REGEX.test(v)) return 'E-mail inválido — ex: nome@empresa.com'
                if (v.length > 254) return 'E-mail muito longo'
                return undefined
            }
            case 'senha': {
                const v = formData.senha || ''
                if (!v) return 'Informe a sua senha'
                if (v.length < 8) return 'Senha muito curta — mínimo 8 caracteres'
                return undefined
            }
            case 'comfSenha': {
                const v = formData.comfSenha || ''
                if (!v) return 'Confirme a sua senha'
                if (v !== formData.senha) return 'As senhas não coincidem'
                return undefined
            }
            default: return undefined
        }
    }

    const validateAll = (): boolean => {
        for (let s = 0; s < totalSteps; s++) {
            if (!validateStep(s)) return false
        }
        return true
    }

    const nextStep = () => {
        if (currentStep < totalSteps - 1) {
            if (!validateStep(currentStep)) return
            setAttemptedFields(new Set())
            updateStep()
            window.scrollTo({ top: 0, behavior: 'smooth' })
            toast.success(`Passo ${currentStep + 2} de ${totalSteps}!`, {
                duration: 1200,
            })
        }
    }

    const handleFinalSubmit = (e?: React.MouseEvent | React.FormEvent) => {
        if (e) e.preventDefault()
        // valida o passo atual e todos anteriores — impede bypass por Enter/submit
        let ok = true
        for (let s = 0; s <= currentStep; s++) {
            if (!validateStep(s)) { ok = false; break }
        }
        if (!ok) return
        if (!validateAll()) return

        setIsSubmitting(true)
        // TODO: chamada API — por enquanto simula
        setTimeout(() => {
            setIsSubmitting(false)
            toast.success('Conta pronta — bem-vindo!')
        }, 900)
    }

    const renderStep = () => {
        const stepProps:Step = { chooseField, chooseValue, setFormData, attemptedFields, getFieldError }
        switch (currentStep) {
        case 0:
           return <Step1 {...stepProps}/>
        case 1:
            return <Step2 {...stepProps}/>
        case 2:
            return <Step3 {...stepProps}/>
        default:
            return null
        }
    }


     const handleKeyDown: React.KeyboardEventHandler<HTMLDivElement> = (e) => {
        if (e.key === 'Enter') {
            // em passos intermediários, Enter = Próximo (com validação), não submit
            if (currentStep < totalSteps - 1) {
                e.preventDefault()
                nextStep()
            } else {
                e.preventDefault()
                handleFinalSubmit(e as unknown as React.FormEvent)
            }
        }
     }

     return<>
         <div className="relative w-full" onKeyDown={handleKeyDown}>
            {/* viewport isolado — overflow só aqui, não vaza pro site */}
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                    key={currentStep}
                    custom={direction}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="w-full will-change-transform"
                >
                  <div className="pt-6">
                      {renderStep()}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            {/* Actions */}
            <div className="pt-7">
              <div className="flex items-center gap-3">
                {currentStep > 0 && (
                  <motion.button
                    type="button"
                    onClick={prevStep}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className="group inline-flex flex-[0.9] items-center justify-center gap-2 rounded-xl border border-line bg-white py-3.5 text-sm font-medium text-steel shadow-sm hover:border-sage/30 hover:bg-offwhite hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/20 transition-all"
                  >
                    <FiArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
                    Voltar
                  </motion.button>
                )}

                {currentStep < totalSteps - 1 ? (
                  <motion.button
                    type="button"
                    onClick={nextStep}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className={`group inline-flex items-center justify-center gap-2 rounded-xl bg-carbon py-3.5 text-sm font-bold text-white shadow-lift hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-carbon/20 transition-all ${currentStep > 0 ? 'flex-[1.35]' : 'w-full'}`}
                  >
                    Próximo
                    <FiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </motion.button>
                ) : (
                  <motion.button
                    type="button"
                    disabled={isSubmitting}
                    onClick={handleFinalSubmit}
                    whileHover={!isSubmitting ? { y: -1 } : undefined}
                    whileTap={!isSubmitting ? { scale: 0.98 } : undefined}
                    className="group inline-flex flex-[1.35] items-center justify-center gap-2 rounded-xl bg-carbon py-3.5 text-sm font-bold text-white shadow-lift hover:bg-ink disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-carbon/20 transition-all"
                  >
                    {isSubmitting ? (
                      <>
                        <BiLoader className="h-4 w-4 animate-spin" />
                        Criando...
                      </>
                    ) : (
                      <>
                        <BiRocket className="h-4 w-4" />
                        Criar conta
                      </>
                    )}
                  </motion.button>
                )}
              </div>

              <p className="mt-4 text-center text-[11px] leading-none tracking-wide text-steel/60">
                Passo {currentStep + 1} de {totalSteps}
              </p>
            </div>

        </div>
    </>
}


