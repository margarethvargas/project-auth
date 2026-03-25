export const COGNITO_SERVICE = Symbol('COGNITO_SERVICE');

export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
    idToken: string;
}

export interface CognitoService {
  registerUser(email: string, password: string, name: string): Promise<void>;
  confirmUser(email:string, code:string): Promise<void>;
  loginUser(email: string, password: string): Promise<AuthTokens>;
  getUser(accessToken: string): Promise<{email: string; name: string }>;
  revokeToken(refreshToken: string): Promise<void>; 
}