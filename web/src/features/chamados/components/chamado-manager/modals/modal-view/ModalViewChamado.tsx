
import { useEffect, useState } from "react"
import { ModalLayout } from "@/layouts/public/ModalLayout";
import { RxFile, RxInfoCircled } from "react-icons/rx";
import { AnimatePresence,motion, type Variants } from "motion/react";
import { Detail } from "./Detail";
import { Anexos } from "./Anexos";
import type { ModalViewChamadoProps } from "../shared/props";
import { FormCall } from "../shared/FormCall";
import type { ChamadoAll } from "@/features/chamados/api/type";
import { chamadoService } from "@/features/chamados/api/chamado.service";
import { RouteFallback } from "@/app/components/RouteFallBack";


// Modal de Edição de Usuário
export const ModalViewChamado = ({
  isOpen,
  onClose,
  onSave,
  type,
  statuses,
  prioridades,
  setVisualizandoChamado,
  chamado,
  onEdit,
  form,
  categoria,
  servicos,
  onAnexosChange
}: ModalViewChamadoProps) => {
  
  const [info,setInfo]=useState(0)
  const [chamadoView,setChamadoView]=useState<ChamadoAll>()
  const [view,setView]=useState(true)
  
  if (!isOpen) return null

  useEffect(
    ()=>{
      findBy()
    },[]
  )
    const findBy = async (): Promise<void>=> {
      const response=await chamadoService.getById(chamado?.id!)
      setChamadoView(response)
    }



  const renderStep = () => {
    switch (info) {
      case 0:
        return <Detail 
                  statuses={statuses}
                  prioridades={prioridades} 
                  chamado={chamadoView!} 
                  type={type}
            />
      case 1:
        return chamado ? (
          <Anexos
            chamado={chamadoView!}
            canUpload={type !== "cliente"}
            onAnexosChange={(anexos) => {
              setVisualizandoChamado((prev) => (prev ? { ...prev, anexos } : prev))
              onAnexosChange?.(anexos)
            }}
          />
        ) : null
      default:
        return null
    }
  }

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

  const subtitiles=[
      {
        subtitle:"Informações",
        Icon:RxInfoCircled
      },
      {
        subtitle:"Anexos",
        Icon:RxFile
      },
  ]

  return (chamadoView==undefined)
  ?<ModalLayout show={isOpen} onClose={onClose} title={"TRIANDO - #"+chamado?.codigo}>
      <RouteFallback/>
    </ModalLayout>
  :<ModalLayout show={isOpen} onClose={onClose} title={"TRIANDO - #"+chamadoView?.codigo}>
        {!view?<FormCall 
          statuses={statuses} 
          prioridades={prioridades} 
          categoria={categoria} 
          servicos={servicos}
          form={form}
          type={type}
          onClose={()=> setView(true)}
          chamado={chamadoView}
          setView={setView}
          onSave={onSave}
          />:
        <>
          <div className="overflow-x-hidden overflow-y-auto max-h-[60vh] -mt-5">
            <div className="flex gap-10 mb-5 ">
              {
                subtitiles.map((sub,index)=> 
                <div onClick={()=>setInfo(index)}  className={`flex  px-4 text-center h-8 justify-start items-center gap-4 ${index!=info?"border-white":"border-muted hover:text-muted"} border-b-2 transition-all cursor-pointer hover:border-muted hover:bg-muted/5 text-black `}>
                  <sub.Icon size={15}/>
                  <h2 className="font-semibold text-xs tracking-[0.10em] transition-all ">  {sub.subtitle}</h2>
                </div>
                )
              }
            </div> 
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait"  initial={false}>
                <motion.div
                  key={info}
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="w-full will-change-transform"
                >
                <div  className={`flex transition-all gap-14 `}>
                    {renderStep()}
                </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-end gap-3 border-t border-line pt-4">
            <button
              onClick={onClose}
              className="rounded-lg border border-line px-6 py-2 text-sm font-semibold text-ink hover:bg-brand-50"
            >
              Fechar
            </button>
            {
              type !== "cliente"&&
              <button
                onClick={() => {
                  if(type == "operador"){
                    setView(false)
                  } else if (chamado) onEdit?.(chamadoView!)

                }}
                className="rounded-lg bg-brand-500 px-6 py-2 text-sm font-semibold text-white shadow-lift hover:bg-brand-700"
              >
                { type == "operador"?" Dar Inicio a Triagem...":"Editar"}
              </button>
            }

            
          </div>
        </>
        }
      </ModalLayout>
  
}