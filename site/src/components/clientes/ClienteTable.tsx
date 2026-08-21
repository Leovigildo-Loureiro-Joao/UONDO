import { motion } from "framer-motion"
import type { TableClienteProps } from "./cliente.type"

export const ClientTable=({clientes,search}:TableClienteProps)=>{
    const filtered = clientes.filter((c) =>
    !search || c.nome.toLowerCase().includes(search.toLowerCase()) || c.contacto.toLowerCase().includes(search.toLowerCase())
  )
   return <>
    <div className="rounded-sm border border-line bg-white/75 p-4 shadow-soft backdrop-blur-xl">
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th className="pb-3 text-xs font-bold uppercase tracking-[0.05em] text-muted">Nome</th>
                <th className="pb-3 text-xs font-bold uppercase tracking-[0.05em] text-muted">Contacto</th>
                <th className="pb-3 text-xs font-bold uppercase tracking-[0.05em] text-muted">Email</th>
                <th className="pb-3 text-xs font-bold uppercase tracking-[0.05em] text-muted">Telefone</th>
                <th className="pb-3 text-xs font-bold uppercase tracking-[0.05em] text-muted">localizacao</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered
                .map((cliente) => (
                  <motion.tr
                    key={cliente.id}
                    whileHover={{ backgroundColor: 'rgba(111, 131, 115, 0.04)' }}
                    className="h-14 transition-colors"
                  >
                    <td className="py-2">
                      <p className="m-0 text-xs text-muted">{cliente.nome}</p>
                    </td>
                    <td>
                      <p className="text-sm font-medium text-ink">{cliente.contacto}</p>
                    </td>
                    <td>
                      <p className="text-sm text-muted">{cliente.email}</p>
                    </td>
                    <td>
                      <p className="text-sm text-muted">{cliente.telefone}</p>
                    </td>
                    <td>
                      <p className="text-sm text-muted">{cliente.localizacao}</p>
                    </td>
                  </motion.tr>
                ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <p className="py-8 text-center text-sm text-muted">Nenhum cliente encontrado.</p>
        )}
      </div>
   </>
   
}