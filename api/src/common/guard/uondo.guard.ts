import { CanActivate, ExecutionContext, ForbiddenException } from "@nestjs/common";

export class UondoGuards implements CanActivate {


    async canActivate(ctx: ExecutionContext): Promise<boolean> {
        const user = ctx.switchToHttp().getRequest().user;
        if (!user) return false;
        const codigo = typeof user?.papel === 'string'
        ? user.papel : user?.papel?.codigo;
        if (codigo === 'cliente') 
            throw new ForbiddenException("Only users authenticate");
        return true;
    }
}