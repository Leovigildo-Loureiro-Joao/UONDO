import { CanActivate, ExecutionContext, ForbiddenException } from "@nestjs/common";

export class TecnicoAdminGuards implements CanActivate {


    async canActivate(ctx: ExecutionContext): Promise<boolean> {
        const user = ctx.switchToHttp().getRequest().user;
        if (!user) return false;
        const codigo = typeof user?.papel === 'string'
        ? user.papel : user?.papel?.codigo;
        if (codigo !== 'tecnico' && codigo !== 'administrador' && codigo !== 'system')
            throw new ForbiddenException("Only tecnico or administrador");
        return true;
    }
}
