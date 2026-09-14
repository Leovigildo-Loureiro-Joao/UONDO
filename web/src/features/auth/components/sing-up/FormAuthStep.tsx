import  { AnimatePresence, motion, type Variants } from "motion/react"
import { useState } from "react"
import { BiArrowToLeft, BiLoader, BiRocket } from "react-icons/bi"
import type { ClienteCreateAccount } from "../../api/types"
import { Step1, Step2, Step3 } from "./Steps"
import { isPhoneValid } from "../../../../utils/phone"
import toast from 'react-hot-toast';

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
    // Animações
    const stepVariants:Variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 200 : -200,
            opacity: 0,
            rotateY: direction > 0 ? 15 : -15,
        }),
        center: {
            x: 0,
            opacity: 1,
            rotateY: 0,
            transition: {
            duration: 0.5,
            type: "spring",
            stiffness: 300,
            damping: 25,
            }
        },
        exit: (direction: number) => ({
            x: direction < 0 ? 200 : -200,
            opacity: 0,
            rotateY: direction < 0 ? 15 : -15,
            transition: {
            duration: 0.4,
            }
        })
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
    }
    }
    
    const [attemptedFields, setAttemptedFields] = useState(new Set<string>())


    const validateStep = (step: number): boolean => {
        console.log(formData)
        const failed = new Set(attemptedFields)
        switch (step) {
        case 0:
            if (!formData.nome) {
            toast.error('Qual é o seu nome?')
            failed.add('nome')
            setAttemptedFields(failed)
            return false
            }
            if (!formData.empresa) {
            toast.error('Escreva o nome da empresa que ira trabalhar usando este sistema')
            failed.add('empresa')
            setAttemptedFields(failed)
            return false
            }
            return true
        case 1:
            if (!formData.telefone || !isPhoneValid(formData.telefone)) {
            toast.error('Telefone: +244 9XX XXX XXX (9 dígitos, sem letras) 📱')
            failed.add('telefone')
            setAttemptedFields(failed)
            return false
            }

            if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            toast.error('Email do restaurante inválido!')
            failed.add('email')
            setAttemptedFields(failed)
            return false
            }
            return true
        case 2:
            if (!formData.senha) {
            toast.error('Informe a sua senha')
            failed.add('senha')
            setAttemptedFields(failed)
            return false
            }
            if (!formData.comfSenha && formData.comfSenha==formData.senha) {
            toast.error('A senha de comfirmacao tem de ser identica a senha da conta')
            failed.add('comfSenha')
            setAttemptedFields(failed)
            return false
            }
            return true
        default:
            return true
        }
    }

    const nextStep = () => {
        if (currentStep < totalSteps - 1) {
        if (!validateStep(currentStep)) {
            return
        }
        setAttemptedFields(new Set())
        updateStep()
        window.scrollTo({ top: 0, behavior: 'smooth' })
        toast.success(`Passo ${currentStep + 2} de ${totalSteps}! 🎉`, {
            duration: 1500,
        })
        }
    }

    const renderStep = () => {
        switch (currentStep) {
        case 0:
           return <Step1 chooseField={chooseField} chooseValue={chooseValue} setFormData={setFormData}/>
        case 1:
            return <Step2 chooseField={chooseField} chooseValue={chooseValue} setFormData={setFormData}/>
        case 2:
            return <Step3 chooseField={chooseField} chooseValue={chooseValue} setFormData={setFormData}/>
        default:
            return null
        }
    }


    return<>
         <div className="relative ">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                  key={currentStep}
                  custom={direction}
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  
                  style={{ perspective: 1000 }}
              >
                <div className="pt-6">
                    {renderStep()}
                </div>
              </motion.div>
            </AnimatePresence>
            {/* Actions com animação */}
            <div className="">
              <div className="pt-6 space-y-3">
                <div className="flex gap-2">
                  {currentStep > 0 && (
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                      <motion.button 
                        type="button" 
                        className="w-full"
                        onClick={prevStep}
                      >
                        <BiArrowToLeft className="w-4 h-4 mr-2" /> Voltar
                      </motion.button>
                    </motion.div>
                  )}
                  {currentStep < totalSteps - 1 ? (
                    <>
                      
                        <motion.button 
                          type="button" 
                          className=" w-full gap-2.5 bg-carbonlight text-white py-3.5 rounded-xl text-sm font-bold shadow-lift hover:bg-carbon transition-all duration-200"
                          onClick={nextStep}
                        >
                          Próximo 
                        </motion.button>
                      
                    </>
                  ) : (
                    <motion.div 
                      whileHover={{ scale: 1.02 }} 
                      whileTap={{ scale: 0.98 }} 
                      className="flex-1"
                    >
                      <motion.button 
                        type="submit" 
                        className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:opacity-90 text-white" 
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <BiLoader className="w-4 h-4 mr-2 animate-spin" />
                            Criando...
                          </>
                        ) : (
                          <>
                            <BiRocket className="w-4 h-4 mr-2" />
                            Criar!
                          </>
                        )}
                      </motion.button>
                    </motion.div>
                  )}
                </div>
                
              </div>
            </div>

        </div>
    </>
}


