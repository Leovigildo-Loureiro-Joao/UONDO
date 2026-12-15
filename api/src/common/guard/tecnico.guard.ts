import { CanActivate, ExecutionContext, ForbiddenException } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

export class TecnicoGuards implements CanActivate {


    async canActivate(ctx: ExecutionContext): Promise<boolean> {
        const user = ctx.switchToHttp().getRequest().user;
        if (!user) return false;
        const codigo = typeof user?.papel === 'string'
        ? user.papel : user?.papel?.codigo;
        if (codigo !== 'tecnico') // adiciona || codigo === 'operador' se quiseres
            throw new ForbiddenException("Only tecnico");
        return true;
    }
}