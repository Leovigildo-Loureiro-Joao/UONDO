import  { motion } from "motion/react"
import { LiaUser, LiaPhoneSolid, LiaLockSolid, LiaKeySolid } from "react-icons/lia"
import { RxCheckCircled } from "react-icons/rx"

export const ProgressBarStep=({totalSteps,viewStep,currentStep}:{totalSteps:number,viewStep:Function,currentStep:number})=>{

    const stepIcons = [LiaKeySolid,LiaUser, LiaPhoneSolid, LiaLockSolid]

    function renderStepIcon(index: number, className = "w-5 h-5") {
        const Icon = stepIcons[index]
        return <Icon className={className} />
    }


    return <>
        <div className="relative px-4 py-2">
          
          <div className="flex justify-between items-center mx-auto ">
            {[...Array(totalSteps)].map((_, index) => (
              <div key={index} className="flex flex-col items-center relative">
                <motion.button
                  type="button"
                  onClick={() => viewStep(index)}
                  className={`relative z-10 w-8 h-8 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                    index <= currentStep 
                      ? 'bg-gradient-to-br from-sage to-carbonlight text-white shadow-lg shadow-carbon/30' 
                      : 'bg-gray-100 text-gray-400'
                  } ${index < currentStep ? 'cursor-pointer hover:scale-110 hover:rotate-3' : 'cursor-default'}`}
                  whileHover={index < currentStep ? { scale: 1.1, rotate: 3 } : {}}
                  whileTap={index < currentStep ? { scale: 0.95 } : {}}
                >
                  {index < currentStep ? (
                    <RxCheckCircled className="w-6 h-6" />
                    ) : (
                    <span className={index === currentStep ? '' : 'opacity-50'}>
                      {renderStepIcon(index, "w-4 h-4")}
                    </span>
                  )}
                </motion.button>

              </div>
            ))}
            {/* Linha de progresso animada */}
            <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200 -z-0 rounded-full">
              <motion.div 
                className="h-full bg-gradient-to-r from-sage to-carbonlight rounded-full"
                initial={{ width: `${(currentStep / (totalSteps - 1)) * 100}%` }}
                animate={{ width: `${(currentStep / (totalSteps - 1)) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        </div>
    </>
}