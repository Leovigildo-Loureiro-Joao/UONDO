import { useMemo } from "react"
import type { ChamadoAll } from "../../../api/type"
import type { StatsChamadoContent } from "../../../content"
import { StatCard } from "./StatCard"




export const StatsChamado=({chamados,content,type}:{chamados:ChamadoAll[],content:StatsChamadoContent[]|undefined,type:"operador"|"administrador"|"tecnico"|"cliente"|undefined|string})=>{
    
    useMemo(() => {
      const values=[]
      values[0] = chamados.length
      if(type=="administrador"){
          values[1] = chamados.filter(c => c.estado !== 'Concluído').length
          values[2] = chamados.filter(c => c.prioridade === 'Crítica' && c.estado !== 'Concluído').length
          values[3] = chamados.filter(c =>
            c.estado === 'Concluído' && 
            c.dataConclusao && 
            new Date(c.dataConclusao).toDateString() === new Date().toDateString()
          ).length
      }
      if(type=="operador"){
          values[1] = chamados.filter(c => c.triadoPor !== "vazio").length
          values[2] = chamados.filter(c => c.triadoPor === "vazio").length
          values[3] = chamados.filter(c =>
            c.estado === 'Cancelado' && 
            c.dataConclusao && 
            new Date(c.dataConclusao).toDateString() === new Date().toDateString()
          ).length
      }
    
      if(content){
        values.forEach((val,i) => {
          content[i].value=val  
        });
      }
      
    }, [chamados])

    return <>
          {/* Stats */}
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {
              content&&content.map((cont)=>{
                return  <StatCard trend="" color={cont.cor} icon={cont.Icon} title={cont.title} value={cont.value} subtitle=""/>
              })
            }
          </section>
    </>
}