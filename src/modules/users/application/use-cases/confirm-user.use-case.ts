import { Inject, Injectable } from '@nestjs/common';
import { COGNITO_SERVICE, type CognitoService } from '../../domain/services/cognito.interface';

@Injectable()
export class ConfirmUserUseCase {
  constructor(
    @Inject(COGNITO_SERVICE)
    private readonly cognitoService: CognitoService,
  ) {}

  async execute(email: string, code: string): Promise<{ message: string }> {
    await this.cognitoService.confirmUser(email, code);
    return { message: 'Cuenta confirmada exitosamente' };
  }
}