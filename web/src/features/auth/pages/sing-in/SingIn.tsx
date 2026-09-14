import { motion } from "motion/react"
import FormField from "../../../../components/FormField"
import { FcGoogle } from "react-icons/fc"
import { Link } from "react-router-dom"

export const SingInPage=()=>{
    const loginFields = [
      { name: 'email', label: 'E-mail', type: 'email', placeholder: 'exemplo@empresa.com' },
      { name: 'senha', label: 'Senha', type: 'password', placeholder: 'Informe a sua senha' },
    ] as const

    return <form className="w-full max-w-[420px] z-10 flex flex-col gap-6">
        <div className="space-y-2">
            <h1 className="text-[26px] font-bold tracking-tight text-ink">Bem-vindo de volta</h1>
            <p className="text-[13px] leading-relaxed text-steel">
              Entre para acompanhar seus chamados em tempo real — rápido e intuitivo.
            </p>
        </div>
        
        <div className="flex flex-col gap-4">
          {loginFields.map((field) => (
          <FormField
              key={field.name}
              labelText={field.label}
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              required
              autoComplete={field.name === 'senha' ? 'current-password' : 'email'}
          />
          ))}
          <div className="flex justify-end -mt-1">
            <a href="#" className="text-xs font-medium text-carbonlight hover:text-carbon transition-colors">
              Esqueceu a senha?
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-1">
            <motion.button
                whileHover={{ scale: 1.01, y: -1 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                className="w-full rounded-xl bg-carbon py-3.5 text-sm font-bold text-white shadow-lift hover:bg-carbonlight transition-all duration-200"
            >
            Entrar
            </motion.button>

            <div className="flex items-center gap-3 py-1">
              <span className="h-px flex-1 bg-line" />
              <span className="text-[11px] tracking-widest uppercase text-steel/70">ou</span>
              <span className="h-px flex-1 bg-line" />
            </div>

            <motion.button
                whileHover={{ scale: 1.01, y: -1 }}
                whileTap={{ scale: 0.99 }}
                type="button"
                className="w-full flex items-center justify-center gap-3 rounded-xl bg-white border border-line py-3.5 px-4 text-sm font-medium text-ink hover:bg-offwhite hover:border-sage/30 focus:ring-2 focus:ring-brand-500/20 focus:outline-none transition-colors"
                >
                <FcGoogle className="text-xl" />
                Continuar com Google
            </motion.button>

            <p className="pt-2 text-center text-sm text-steel">
              Ainda não tem conta?{' '}
              <Link to="/auth/sing-up" className="font-semibold text-carbon hover:text-carbonlight underline-offset-4 hover:underline transition-colors">
                Criar conta
              </Link>
            </p>
        </div>

    </form>
}
