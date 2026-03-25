import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserOrmEntity } from './infrastructure/persistence/typeorm/entities/user.orm-entity';
import { TypeOrmUserRepository } from './infrastructure/persistence/typeorm/repositories/typeorm-user.repository';
import { USER_REPOSITORY } from './domain/repositories/user.repository';
import { UsersController } from './interfaces/http/controllers/users.controller';
import { CreateUserUseCase } from './application/use-cases/create-user.use-case';
import { GetAllUsersUseCase } from './application/use-cases/get-all-users.use-case';
import { GetUserByIdUseCase } from './application/use-cases/get-user-by-id.use-case';
import { DeleteUserUseCase } from './application/use-cases/delete-user.use-case';
import { UpdateUserUseCase } from './application/use-cases/update-user.use.case';
import { AwsCognitoService } from './infrastructure/services/cognito.service';
import { COGNITO_SERVICE } from './domain/services/cognito.interface';
import { ConfirmUserUseCase } from './application/use-cases/confirm-user.use-case';
import { LoginUserUseCase } from './application/use-cases/login-user.use-case';
import { GetProfileUseCase } from './application/use-cases/get-profile.use-case';
import { LogOutUseCase } from './application/use-cases/logout-user.use-case';

@Module({
  imports: [TypeOrmModule.forFeature([UserOrmEntity])],
  controllers: [UsersController],
  providers: [
    { provide: USER_REPOSITORY, useClass: TypeOrmUserRepository },
    { provide: COGNITO_SERVICE, useClass: AwsCognitoService },
    CreateUserUseCase,
    GetAllUsersUseCase,
    GetUserByIdUseCase,
    UpdateUserUseCase,
    DeleteUserUseCase,
    ConfirmUserUseCase,
    LoginUserUseCase,
    GetProfileUseCase,
    LogOutUseCase,
  ],
})
export class UsersModule {}