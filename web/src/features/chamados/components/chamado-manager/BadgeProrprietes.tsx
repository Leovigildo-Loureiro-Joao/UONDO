export const PrioridadeBadge = ({ prioridade,color}: { prioridade: string,color:string }) => {
  const styles=`bg-${color}-600 text-white`
    

  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-bold ${styles}`}>
      {prioridade}
    </span>
  )
}