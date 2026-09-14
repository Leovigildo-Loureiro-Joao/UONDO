import { motion } from "motion/react"
import FormField from "../../../../components/FormField"
import { FcGoogle } from "react-icons/fc"


export const SingInPage=()=>{
    const loginfileds = [
  { name: 'email', label: 'Email', type: 'email', placeholder: 'exemplo@empresa.com' },
  { name: 'empresa', label: 'Senha', type: 'password', placeholder: 'Informe a sua senha' },
]
    return <form className="w-4/5 z-10 gap-5 flex flex-col">
        <div>
            <h1 className="text-2xl font-bold">Entrar</h1>
            <p className="text-xs">Nossos clientes tem uma vantagem pois podem acompanhar o processo do seu chamado de uma forma rapida e intuitiva</p>
        </div>
        
        {loginfileds.map((field) => (
        <FormField
            key={field.name}
            labelText={field.label}
            type={field.type}
            name={field.name}
            placeholder={field.placeholder}
        />
        ))}
        <div className="flex flex-col gap-4 justify-center items-center">
            <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="gap-2.5 bg-carbonlight text-white w-full py-3.5 rounded-lg text-sm font-bold shadow-lift hover:bg-carbon transition-all duration-200"
            >
            Entrar
            </motion.button>
            <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                
                className="w-full flex items-center justify-center gap-3 bg-white  border border-gray-300 dark:border-gray-600 text-gray-700  py-3 px-4 rounded-lg font-medium hover:bg-gray-50  focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm lg:text-base"
                >
                <FcGoogle className="text-xl" />
                {false ? 'Processando...' : 'Continuar com Google'}
            </motion.button>
            <a href="/auth/sing-up">Criar Conta</a>
        </div>

    </form>
}