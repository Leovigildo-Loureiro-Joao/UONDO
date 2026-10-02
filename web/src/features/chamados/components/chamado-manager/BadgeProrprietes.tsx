export const PrioridadeBadge = ({ prioridade,color}: { prioridade: string,color:string }) => {
  
    

  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-bold bg-${color}-600 text-white`}>
      {prioridade}
    </span>
  )
}