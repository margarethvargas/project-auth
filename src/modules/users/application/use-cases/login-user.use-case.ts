import { Inject, Injectable } from '@nestjs/common';
import type { CognitoService, AuthTokens } from '../../domain/services/cognito.interface';
import { COGNITO_SERVICE } from '../../domain/services/cognito.interface';

@Injectable()
export class LoginUserUseCase {
  constructor(
    @Inject(COGNITO_SERVICE)
    private readonly cognitoService: CognitoService,
  ) {}

  async execute(email: string, password: string): Promise<AuthTokens> {
    return this.cognitoService.loginUser(email, password);
  }
}