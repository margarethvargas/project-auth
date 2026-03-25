import { Inject, Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { User } from '../../domain/entities/user.entity';
import { type UserRepository, USER_REPOSITORY } from '../../domain/repositories/user.repository';
import { COGNITO_SERVICE, type CognitoService} from '../../domain/services/cognito.interface';
import { CreateUserDto } from '../dtos/create-user.dto';

@Injectable()
export class CreateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository,
    @Inject(COGNITO_SERVICE)
    private readonly cognitoService: CognitoService,
  ) {}

  async execute(dto: CreateUserDto): Promise<User> {
    // 1. Registrar en Cognito primero
    //    Si falla (email duplicado, password débil), no llegamos al paso 2
    await this.cognitoService.registerUser(dto.email, dto.password, dto.name);

    // 2. Guardar en PostgreSQL
    const user = new User(
      uuidv4(),
      dto.name,
      dto.email,
      new Date(),
    );
    await this.userRepository.create(user);
    return user;
  }
}