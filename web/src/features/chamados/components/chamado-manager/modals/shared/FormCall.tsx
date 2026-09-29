import { useTecnicosDisponiveis } from "@/features/chamados/hooks/useTecnicos"
import FormField from "../../../abrir-chamado/FormField"
import type { FormCallProps } from "./props"
import { useEffect } from "react"




export const FormCall=({form,setView,categoria,prioridades,servicos,chamado,onSave,onClose}:FormCallProps)=>{
    const {carregarTecnicos,tecnicos} = useTecnicosDisponiveis()
    const {register} = form
    useEffect(()=> {
        carregarTecnicos()
    },[carregarTecnicos])
    console.log(chamado)

    return (
          <form className="mt-4 space-y-4" onSubmit={(e) => {
            e.preventDefault()
            onSave(e.currentTarget as HTMLFormElement,chamado?.id)
        }}>
          <div className="grid gap-4 md:grid-cols-2">
            
            

            <FormField 
              as="select" 
              labelText="Seleciona a categoria do chamado?" 
              name="categoria" 
              defaultValue={chamado?.categoriaProblema||""}
              required>
                <option value="">Selecione</option>
                {categoria.map((tipo) => (tipo.codigo.includes("interno")?<></>:
                <option key={tipo.codigo} value={tipo.codigo}>
                    {tipo.nome}
              </option>
                ))}
            </FormField>

            <FormField 
              as="select" 
              labelText="Qual servico do chamado?" 
              name="servico" 
              defaultValue={chamado?.tipoServico||""}
              required>
                <option value="">Selecione</option>
                {servicos.map((tipo) => (tipo.codigo.includes("interno")?<></>:
                <option key={tipo.codigo} value={tipo.codigo}>
                    {tipo.nome}
              </option>
                ))}
            </FormField>

            <FormField 
              as="select" 
              labelText="Que prioridade este chamado se encontra?" 
              name="prioridade" 
              defaultValue={chamado?.prioridade||""}
              required>
                <option value="">Selecione</option>
                {prioridades.map((tipo) => (tipo.codigo.includes("interno")?<></>:
                <option key={tipo.codigo} value={tipo.codigo}>
                    {tipo.nome}
              </option>
                ))}
            </FormField>

            <FormField 
              as="select"
              labelText="Selecione um tecnico?" 
              name="tecnico" 
              required
              defaultValue={chamado?.tecnicoResponsavel||""}>
                <option value="">Selecione</option>
                {tecnicos.map((tipo) => (
                    <option key={tipo.id} value={tipo.id}>
                    {`${tipo.nome} - ${tipo.papel}`}
              </option>
                ))}
            </FormField>

              <FormField
                key={"dataAgendada"}
                labelText={"Data para o diagnostico"}
                name={"dataAgendada"}
                placeholder={"Descreva o que observou"}
                defaultValue={"05/02/2026"}
                type="date"
                required
              />
              <FormField
                as="textarea"
                key={"observacoes"}
                labelText={"Observações"}
                name={"observacoes"}
                placeholder={"Descreva o que observou"}
                defaultValue={chamado?.observacoesInternas||""}
                required
              />
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-line pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-line px-6 py-2 text-sm font-semibold text-ink hover:bg-brand-50"
            >
               {setView? 'Checar novamente' : 'Cancelar'}
              
            </button>
            <button
              type="submit"
              className="rounded-lg bg-brand-500 px-6 py-2 text-sm font-semibold text-white shadow-lift hover:bg-brand-700"
            >
              {chamado ? 'Salvar Alterações' : 'Criar Chamado'}
            </button>
          </div>
        </form>
    )
}