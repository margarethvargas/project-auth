import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  CognitoIdentityProviderClient,
  GetUserCommand,
} from '@aws-sdk/client-cognito-identity-provider';

// El Guard intercepta cada request antes de que llegue al controller.
// Valida el accessToken con Cognito y adjunta el usuario al request.

@Injectable()
export class CognitoAuthGuard implements CanActivate {
  private readonly client: CognitoIdentityProviderClient;

  constructor(private readonly config: ConfigService) {
    this.client = new CognitoIdentityProviderClient({
      region: this.config.get<string>('AWS_REGION'),
    });
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    // 1. Extraer el token del header Authorization
    const authorization = request.headers['authorization'];
    if (!authorization) {
      throw new UnauthorizedException('Token no proporcionado');
    }

    const accessToken = authorization.replace('Bearer ', '');

    // 2. Validar el token con Cognito
    const command = new GetUserCommand({ AccessToken: accessToken });
    const response = await this.client.send(command).catch(() => {
      throw new UnauthorizedException('Token inválido o expirado');
    });

    // 3. Adjuntar el usuario al request
    const email = response.UserAttributes?.find(a => a.Name === 'email')?.Value ?? '';
    const name  = response.UserAttributes?.find(a => a.Name === 'name')?.Value  ?? '';

    request.user = { email, name };

    return true;
  }
}