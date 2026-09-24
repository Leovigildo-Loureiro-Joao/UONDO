import { PlusIcon } from "@heroicons/react/24/outline"
import type { HeaderChamadoContent } from "../../content"



export const HeaderChamado=({content}:{content:HeaderChamadoContent|undefined})=>{
    return content&&<>
              <header className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl font-bold text-ink">
                    {content?.title}
                  </h1>
                  <p className="mt-1 text-muted">
                    {content?.detail}
                  </p>
                </div>
                {content?.addButton&&(
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => {
                            
                            }}
                            className="flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-lift transition-all hover:bg-brand-700"
                        >
                            <PlusIcon className="h-5 w-5" />
                            Novo Chamado
                        </button>
                    </div>
                )}
              </header>
            </>
}