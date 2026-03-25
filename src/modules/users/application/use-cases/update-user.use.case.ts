import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { type UserRepository, USER_REPOSITORY } from '../../domain/repositories/user.repository';
import { UpdateUserDto } from '../dtos/update-user.dto';
import { User } from '../../domain/entities/user.entity';

@Injectable()
export class UpdateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository,
  ) {}

  async execute(id: string, dto: UpdateUserDto): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) throw new NotFoundException('Usuario no encontrado');

    if (dto.name) user.updateName(dto.name);
    if (dto.email) user.email = dto.email;

    await this.userRepository.update(user);
    return user;
  }
}