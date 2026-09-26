import type { ChamadoAll } from "@/features/chamados/api/type"

  export const Anexos=({chamado}:{chamado:ChamadoAll})=>{

    console.log(chamado)

    return   <div className="w-full max-w-xl ">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.10em] text-muted p-2">Imagens</h3>
                <div className="grid-cols-3 p-2">
                  {
                    chamado?.anexos.map(
                      (call)=> call.file.includes("image")&&
                        <figure className="p-2 border-2 w-52 h-52 rounded-md overflow-hidden border-brand-500">
                          <img src={`${call.caminho}`} className="w-52 h-52 object-cover" />
                        </figure>
                      
                    )
                  }
                </div>
              </div>
              <div  >
                <h3 className="text-xs font-bold uppercase tracking-[0.10em] text-muted p-2">Documentos</h3>
                <div className="grid-cols-3">
                {
                   chamado?.anexos.map(
                    (call)=> call.file.includes("application")&&
                      <figure className="p-2 border-2 border-brand-500 rounded-sm ">
                        <img src={`${call.caminho}`} className="w-52 h-52 object-cover" />
                      </figure>
                    
                  )
                }
                </div>
              </div>
            </div>
  }