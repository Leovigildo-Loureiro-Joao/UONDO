import { useState } from "react"
import { ProgressBarStep } from "../../components/sing-up/ProgressBarStep"
import { FormAuthStep } from "../../components/sing-up/FormAuthStep"


export const SingUpPage=()=>{

  const [currentStep, setCurrentStep] = useState(0)
  const [direction, setDirection] = useState(0)
  const totalSteps = 3

  const prevStep = () => {
    if (currentStep > 0) {
    setDirection(-1)
    setCurrentStep(currentStep - 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  function viewStep(index:number) {
      if (index < currentStep) {
          setDirection(index > currentStep ? 1 : -1)
          setCurrentStep(index)
      }
  }

  function updateStep() {
    setDirection(1)
    setCurrentStep(currentStep + 1)
  }

  return <>
    <form onSubmit={(e) => e.preventDefault()} noValidate className="w-full max-w-[420px] z-10 flex flex-col gap-6 py-2">
        <div className="space-y-2">
          <h1 className="text-[26px] font-bold tracking-tight text-ink">Criar conta</h1>
          <p className="text-[13px] leading-relaxed text-steel">
            Crie sua conta e acompanhe todos os seus chamados em tempo real — rápido, seguro e intuitivo.
          </p>
        </div>
        <div className="">
          {/* Progress Bar Estilizada */}
          <ProgressBarStep 
            currentStep={currentStep}
            totalSteps={totalSteps}
            viewStep={viewStep}
            />

          <FormAuthStep 
            currentStep={currentStep}
            direction={direction} 
            prevStep={prevStep}
            totalSteps={totalSteps}
            updateStep={updateStep}/>

        </div>
    </form>
  </>
  
}