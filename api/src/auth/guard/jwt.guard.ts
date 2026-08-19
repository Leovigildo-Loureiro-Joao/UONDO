import { AuthGuard } from "@nestjs/passport";

export class JWTGuards extends AuthGuard("jwt") {
    constructor() {
        super();
    }
}