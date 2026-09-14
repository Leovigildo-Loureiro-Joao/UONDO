import { useState } from "react"
import { ProgressBarStep } from "../../components/sing-up/ProgressBarStep"
import { FormAuthStep } from "../../components/sing-up/FormAuthStep"
import { useSingUp } from "../../hooks/useSingUp"

export const SingUpPage = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const [direction, setDirection] = useState(0)
  const totalSteps = 3

  // hook único — zod + react-hook-form + submit real
  const { form, submit, validateStep, isSubmitting, error } = useSingUp()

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

  return (
    <div className="w-full max-w-[420px] z-10 flex flex-col gap-6 py-2">
      <div className="space-y-2">
        <h1 className="text-[26px] font-bold tracking-tight text-ink">Criar conta</h1>
        <p className="text-[13px] leading-relaxed text-steel">
          Crie sua conta e acompanhe todos os seus chamados em tempo real — rápido, seguro e intuitivo.
        </p>
      </div>

      <ProgressBarStep currentStep={currentStep} totalSteps={totalSteps} viewStep={viewStep} />

      {/* o FormAuthStep agora consome o mesmo form (zod) */}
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
