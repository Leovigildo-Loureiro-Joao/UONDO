import { AnimatePresence, motion, type Variants } from "motion/react"
import { BiLoader, BiRocket } from "react-icons/bi"
import { FiArrowLeft, FiArrowRight } from "react-icons/fi"
import toast from "react-hot-toast"
import type { UseFormReturn } from "react-hook-form"
import type { RegisterUondoFormData } from "@/features/auth/schemas/auth.schema"
import {Step0, Step1, Step2, Step3 } from "./Steps"
import { Link } from "react-router-dom"

type Props = {
  direction: number
  currentStep: number
  totalSteps: number
  updateStep: () => Promise<void> | void
  prevStep: () => void
  form: UseFormReturn<RegisterUondoFormData>
  submit: (e?: React.BaseSyntheticEvent) => Promise<void>
  validateStep: (step: number) => Promise<boolean>
  isSubmitting: boolean
  serverError: string | null
}

export const FormAuthStep = ({
  direction,
  currentStep,
  totalSteps,
  updateStep,
  prevStep,
  form,
  submit,
  validateStep,
  isSubmitting,
  serverError,
}: Props) => {
  const stepVariants: Variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 28 : -28, opacity: 0 }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 28 : -28,
      opacity: 0,
      transition: { duration: 0.2, ease: [0.4, 0, 1, 1] as const },
    }),
  }

  const nextStep = async () => {
    if (currentStep < totalSteps - 1) {
      const ok = await validateStep(currentStep)
      if (!ok) return
      await updateStep()
      toast.success(`Passo ${currentStep + 2} de ${totalSteps}!`, { duration: 1200 })
    }
  }

  const handleFinalSubmit = async (e?: React.MouseEvent | React.FormEvent) => {
    if (e) e.preventDefault()
    // valida todos os steps antes de submeter (impede bypass)
    for (let s = 0; s <= currentStep; s++) {
      const ok = await validateStep(s)
      if (!ok) return
    }
    // trigger final + submit via react-hook-form (zod)
    await submit()
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <Step0 form={form} />
      case 1:
        return <Step1 form={form} />
      case 2:
        return <Step2 form={form} />
      case 3:
        return <Step3 form={form} />
      default:
        return null
    }
  }

  const handleKeyDown: React.KeyboardEventHandler<HTMLDivElement> = async (e) => {
    if (e.key === "Enter") {
      if (currentStep < totalSteps - 1) {
        e.preventDefault()
        await nextStep()
      } else {
        e.preventDefault()
        await handleFinalSubmit(e as unknown as React.FormEvent)
      }
    }
  }

  return (
    <div className="relative w-full" onKeyDown={handleKeyDown}>
      {/* viewport isolado */}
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
            <div className="pt-6">{renderStep()}</div>
          </motion.div>
        </AnimatePresence>
      </div>

      {serverError && (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
          {serverError}
        </p>
      )}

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
              className={`group inline-flex items-center justify-center gap-2 rounded-xl bg-carbon py-3.5 text-sm font-bold text-white shadow-lift hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-carbon/20 transition-all ${currentStep > 0 ? "flex-[1.35]" : "w-full"}`}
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

        <p className="mt-3 text-center text-sm text-steel">
          Já tem conta?{" "}
          <Link to="/auth/sing-in" className="font-semibold text-carbon hover:text-carbonlight underline-offset-4 hover:underline">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  )
}
