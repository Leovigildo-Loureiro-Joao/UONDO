

export const StatusBadge = ({ status,color }: { status: string,color: string }) => {
  const styles= `bg-${color}-500/15 text-${color}-800 ring-1 ring-${color}-500/20`
 
  return (
    <span className={`inline-flex items-center text-nowrap rounded-full px-2  py-1 text-xs font-semibold ${styles}`}>
      {status}
    </span>
  )
}