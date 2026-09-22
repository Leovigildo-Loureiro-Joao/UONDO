import { useEffect, useState } from "react"
import { ProgressBarStep } from "@/features/auth/components/master_sing/ProgressBarStep"
import { FormAuthStep } from "@/features/auth/components/master_sing/FormAuthStep"
import { useMasterSing } from "@/features/auth/hooks/useMasterSing"
import { authService } from "../../api/auth.service"
import { useNavigate } from "react-router-dom"
import { RouteFallback } from "@/app/components/RouteFallBack"

export const MasterSingPage = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const [direction, setDirection] = useState(0)
  const { form, submit, validateStep,loading, isSubmitting, error,redirectAcess } = useMasterSing()
  const totalSteps =  4

  useEffect(()=>{
    redirectAcess()
  },[redirectAcess])

  

  const prevStep = () => {
    if (currentStep > 0) {
      setDirection(-1)
      setCurrentStep(currentStep - 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  function viewStep(index: number) {
    if (index < currentStep) {
      setDirection(index > currentStep ? 1 : -1)
      setCurrentStep(index)
    }
  }

  async function updateStep() {
    const ok = await validateStep(currentStep)
    if (!ok) return
    setDirection(1)
    setCurrentStep((s) => s + 1)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }


  if (!loading) {
    return <RouteFallback/>
  }




  return (
    <div className="w-full max-w-[420px] z-10 flex flex-col gap-6 py-2">
      <div className="space-y-2">
        <h1 className="text-[26px] font-bold tracking-tight text-ink">Master Conta</h1>
        <p className="text-[13px] leading-relaxed text-steel">
          Bem vindo a zona master. Seja bastante cuidadoso com estes dados de maneira a nao causar imprevistos
        </p>
      </div>

      <ProgressBarStep currentStep={currentStep} totalSteps={totalSteps} viewStep={viewStep} />

      <FormAuthStep
        currentStep={currentStep}
        direction={direction}
        prevStep={prevStep}
        totalSteps={totalSteps}
        updateStep={updateStep}
        form={form}
        submit={submit}
        validateStep={validateStep}
        isSubmitting={isSubmitting}
        serverError={error}
      />
    </div>
  )
}
