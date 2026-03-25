import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CognitoIdentityProviderClient, SignUpCommand,ConfirmSignUpCommand, InitiateAuthCommand, GetUserCommand, RevokeTokenCommand} from '@aws-sdk/client-cognito-identity-provider';
import { AuthTokens, CognitoService } from '../../domain/services/cognito.interface';
import * as crypto from 'crypto';

@Injectable()
export class AwsCognitoService implements CognitoService {
  private readonly client: CognitoIdentityProviderClient;
  private readonly clientId: string;
  private readonly clientSecret: string;

  constructor(private readonly config: ConfigService) {
    this.client = new CognitoIdentityProviderClient({
      region: this.config.get<string>('AWS_REGION'),
    });
    this.clientId = this.config.get<string>('COGNITO_CLIENT_ID') ?? '';
    this.clientSecret = this.config.get<string>('COGNITO_CLIENT_SECRET') ?? ''
  }

  private calculateSecretHash(email: string): string {
    return crypto
      .createHmac('sha256', this.clientSecret)
      .update(email + this.clientId)
      .digest('base64');
  }

  async registerUser(email: string, password: string, name:string): Promise<void> {
    const command = new SignUpCommand({
      ClientId: this.clientId,
      SecretHash: this.calculateSecretHash(email),
      Username: email,
      Password: password,
      UserAttributes: [
        // { Name: 'email', Value: email },
        { Name: 'name', Value: name },
      ],
    });

    await this.client.send(command);
  }


  async confirmUser(email: string, code: string): Promise<void> {
    const command = new ConfirmSignUpCommand({
      ClientId: this.clientId,
      SecretHash: this.calculateSecretHash(email),
      Username: email,
      ConfirmationCode: code
    });

    await this.client.send(command);
  }

  async loginUser(email: string, password: string): Promise<AuthTokens> {
      const command = new InitiateAuthCommand({
        AuthFlow:   'USER_PASSWORD_AUTH',
        ClientId:   this.clientId,
        AuthParameters: {
            USERNAME: email,
            PASSWORD: password,
            SECRET_HASH: this.calculateSecretHash(email),
        },
      })

    const response = await this.client.send(command);

    return {
        accessToken: response.AuthenticationResult?.AccessToken?? '',
        idToken: response.AuthenticationResult?.IdToken?? '',
        refreshToken: response.AuthenticationResult?.RefreshToken ?? '',
    };

  }

  async getUser(accessToken: string): Promise<{ email: string; name: string }> {
    const command = new GetUserCommand({
        AccessToken: accessToken,
    });

    const response = await this.client.send(command);

    const email = response.UserAttributes?.find(a =>a.Name === 'email')?.Value ?? '';
    const name = response.UserAttributes?.find(a =>a.Name === 'name')?.Value ?? '';

    return { email, name};
  }

  async revokeToken(refreshToken: string): Promise<void> {
      const command = new RevokeTokenCommand({
        ClientId:   this.clientId,
        ClientSecret: this.clientSecret,
        Token: refreshToken,
      });

      await this.client.send(command);
  }


}