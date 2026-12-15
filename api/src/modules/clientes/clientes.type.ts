import { Prisma } from "generated/prisma/client";

export type ClienteLazy = Prisma.ClienteGetPayload<{
  include: {
    perfil:true,
    tipoCliente:true,
  };
}>;
