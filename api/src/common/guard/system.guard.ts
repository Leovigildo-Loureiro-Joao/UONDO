import { CanActivate, ExecutionContext, ForbiddenException } from "@nestjs/common";

export class SystemBootstrapGuard implements CanActivate {


    async canActivate(ctx: ExecutionContext): Promise<boolean> {
        const req = ctx.switchToHttp().getRequest();
        const codigo = typeof req.user?.papel === 'string'
        ? req.user.papel : req.user?.papel?.codigo;

        if (codigo !== 'system')
            throw new ForbiddenException("Only setup");
        return true;
    }
}