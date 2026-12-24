import { ExecutionContext, Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/**
 * Para endpoints @Public() que también aceptan usuarios logueados.
 * Sin header Authorization pasa como invitado; con token, tiene que ser válido.
 */
@Injectable()
export class OptionalJwtAuthGuard extends AuthGuard('jwt') {
  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<{
      headers: { authorization?: string };
    }>();

    if (!request.headers.authorization) return true;

    return super.canActivate(context);
  }
}
