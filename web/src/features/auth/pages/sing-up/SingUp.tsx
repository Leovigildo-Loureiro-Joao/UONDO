import { useEffect, useState } from "react"
import { ProgressBarStep } from "@/features/auth/components/sing_up/ProgressBarStep"
import { FormAuthStep } from "@/features/auth/components/sing_up/FormAuthStep"
import { LeadPasswordStep } from "@/features/auth/components/sing_up/LeadPasswordStep"
import { useSingUp } from "@/features/auth/hooks/useSingUp"
import { motion } from "motion/react"
import { BiLoader, BiRocket } from "react-icons/bi"
import { Link } from "react-router-dom"

export const SingUpPage = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const [direction, setDirection] = useState(0)

  const { form, submit, validateStep, isSubmitting, error, isLead, leadLoading, leadInfo } = useSingUp(false)
  const totalSteps = isLead ? 1 : 3

  useEffect(() => {
    if (isLead) setCurrentStep(0)
  }, [isLead])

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

  if (isLead) {
    const handleLeadSubmit = async (e?: React.FormEvent) => {
      if (e) e.preventDefault()
      const ok = await validateStep(2)
      if (!ok) return
      await submit(e as unknown as React.BaseSyntheticEvent)
    }

    return (
      <div className="w-full max-w-[420px] z-10 flex flex-col gap-6 py-2">
        <div className="space-y-2">
          <h1 className="text-[26px] font-bold tracking-tight text-ink">Finalize seu cadastro</h1>
          <p className="text-[13px] leading-relaxed text-steel">
            Identificamos seu chamado como <strong className="text-ink">lead</strong> — já temos seus dados. Só crie sua senha para ativar o acompanhamento em tempo real.
          </p>
        </div>

        {leadLoading ? (
          <div className="flex items-center gap-2 text-sm text-steel py-8">
            <BiLoader className="h-4 w-4 animate-spin" /> Carregando seus dados...
          </div>
        ) : (
          <>
            <LeadPasswordStep form={form} leadInfo={leadInfo as never} />
            {error && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">{error}</p>
            )}
            <motion.button
              type="button"
              disabled={isSubmitting}
              onClick={handleLeadSubmit}
              whileHover={!isSubmitting ? { y: -1 } : undefined}
              whileTap={!isSubmitting ? { scale: 0.98 } : undefined}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-carbon py-3.5 text-sm font-bold text-white shadow-lift hover:bg-ink disabled:opacity-50"
            >
              {isSubmitting ? <><BiLoader className="h-4 w-4 animate-spin" /> Criando...</> : <><BiRocket className="h-4 w-4" /> Criar conta e entrar</>}
            </motion.button>
            <p className="text-center text-sm text-steel">
              Já tem conta? <Link to="/auth/sing-in" className="font-semibold text-carbon hover:underline">Entrar</Link>
            </p>
          </>
        )}
      </div>
    )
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
