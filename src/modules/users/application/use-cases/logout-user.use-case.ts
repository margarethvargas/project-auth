import { Inject, Injectable } from "@nestjs/common";
import { COGNITO_SERVICE, type CognitoService } from "../../domain/services/cognito.interface";


@Injectable()
export class LogOutUseCase {
    constructor(
        @Inject(COGNITO_SERVICE)
        private readonly cognitoService: CognitoService,
    ){}

    async execute(refreshToken:string): Promise<void>{
        return this.cognitoService.revokeToken(refreshToken);
    }
}
