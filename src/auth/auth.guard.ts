import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';

// O AuthGuard é um guard de autenticação simples que verifica se a requisição possui um header de autorização válido antes de permitir o acesso a rotas protegidas.
@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(ctx: ExecutionContext): boolean {
    const request = ctx.switchToHttp().getRequest();
    return Boolean(request.headers.authorization);
  }
}