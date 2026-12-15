import { Prisma } from "generated/prisma/client";


export type PerfilSimpleData = Prisma.PerfilGetPayload<{
  include: {
    papel:true
  };
}>;