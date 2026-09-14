import { RoleRouter } from './roleRoutes'
import { PublicRoutes } from './PublicRoutes'

export const RoutesSystem = () => {
  return (
    <>
      <PublicRoutes />
      <RoleRouter />
    </>
  )
}