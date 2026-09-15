import  { motion } from "motion/react"
import { Link } from "react-router-dom"
import FormField from "@/components/FormField"
import { useSingIn } from "@/features/auth/hooks/useSingIn"
import { useGoogleLogin } from "@/features/auth/hooks/useGoogleLogin"

export const FormSing=()=>{
    const { form, submit, isSubmitting, error } = useSingIn()
    const { register, formState: { errors } } = form
    const { containerRef, isReady, isLoading: isGoogleLoading, error: googleError } = useGoogleLogin()


    return <form
                onSubmit={submit}
                noValidate
            >
            <div className="flex flex-col gap-4">
                <FormField
                    labelText="E-mail"
                    type="email"
                    placeholder="exemplo@empresa.com"
                    required
                    autoComplete="email"
                    error={errors.email?.message}
                    invalid={!!error}
                    aria-invalid={!!errors.email || !!error}
                    {...register("email")}
                />
                <FormField
                    labelText="Senha"
                    type="password"
                    placeholder="Informe a sua senha"
                    required
                    autoComplete="current-password"
                    error={errors.password?.message}
                    invalid={!!error}
                    aria-invalid={!!errors.password || !!error}
                    {...register("password")}
                />
                <div className="flex justify-end -mt-1">
                    <a href="#" className="text-xs font-medium text-carbonlight hover:text-carbon transition-colors">
                    Esqueceu a senha?
                    </a>
                </div>
            </div>
             <div className="flex flex-col gap-3 pt-1">
             <motion.button
                whileHover={{ scale: isSubmitting ? undefined : 1.01, y: isSubmitting ? undefined : -1 }}
                whileTap={{ scale: isSubmitting ? undefined : 0.99 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-carbon py-3.5 text-sm font-bold text-white shadow-lift hover:bg-carbonlight transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
            >
            {isSubmitting ? "Entrando..." : "Entrar"}
            </motion.button>

            <div className="flex items-center gap-3 py-1">
              <span className="h-px flex-1 bg-line" />
              <span className="text-[11px] tracking-widest uppercase text-steel/70">ou</span>
              <span className="h-px flex-1 bg-line" />
            </div>

            <div className="w-full">
              <div
                ref={containerRef}
                className="w-full flex justify-center [&>div]:w-full [&>div>div]:w-full [&>iframe]:w-full"
                aria-busy={!isReady || isGoogleLoading}
              />
              {!isReady && (
                <button
                  type="button"
                  disabled
                  className="w-full flex items-center justify-center gap-3 rounded-xl bg-white border border-line py-3.5 px-4 text-sm font-medium text-ink opacity-60 cursor-wait"
                >
                  Carregando Google...
                </button>
              )}
              {googleError && (
                <p className="pt-2 text-center text-xs text-red-600">{googleError}</p>
              )}
            </div>

            <p className="pt-2 text-center text-sm text-steel">
              Ainda não tem conta?{' '}
              <Link to="/auth/sing-up" className="font-semibold text-carbon hover:text-carbonlight underline-offset-4 hover:underline transition-colors">
                Criar conta
              </Link>
            </p>
        </div>
        </form>
}