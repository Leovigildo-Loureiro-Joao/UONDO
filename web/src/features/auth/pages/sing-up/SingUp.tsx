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
    <form className="w-4/5 z-10 overflow-hidden  gap-5 h-screen py-10  flex flex-col">
        <div>
          <h1 className="text-2xl font-bold">Criar Conta</h1>
          <div>
            <p className="text-xs">Nossos clientes tem uma vantagem pois podem acompanhar o processo do seu chamado de uma forma rapida e intuitiva</p>
          </div>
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