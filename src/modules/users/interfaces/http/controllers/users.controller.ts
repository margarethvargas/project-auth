import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { CreateUserUseCase } from '../../../application/use-cases/create-user.use-case';
import { GetAllUsersUseCase } from '../../../application/use-cases/get-all-users.use-case';
import { GetUserByIdUseCase } from '../../../application/use-cases/get-user-by-id.use-case';
import { DeleteUserUseCase } from '../../../application/use-cases/delete-user.use-case';
import { CreateUserDto } from '../../../application/dtos/create-user.dto';
import { UpdateUserDto } from '../../../application/dtos/update-user.dto';
import { UpdateUserUseCase } from 'src/modules/users/application/use-cases/update-user.use.case';
import { ConfirmUserUseCase } from '../../../application/use-cases/confirm-user.use-case';
import { ConfirmUserDto } from '../../../application/dtos/confirm-user.dto';
import { LoginUserUseCase } from 'src/modules/users/application/use-cases/login-user.use-case';
import { LoginUserDto } from 'src/modules/users/application/dtos/login-user.dto';
import { GetProfileUseCase } from 'src/modules/users/application/use-cases/get-profile.use-case';
import { CognitoAuthGuard } from 'src/shared/infrastructure/guards/cognito-auth.guard';
import { CurrentUser } from 'src/shared/infrastructure/guards/current-user.decorator';
import { LogOutDto } from 'src/modules/users/application/dtos/logout-user.dto';
import { LogOutUseCase } from 'src/modules/users/application/use-cases/logout-user.use-case';

@Controller('users')
export class UsersController {
  constructor(
    private readonly createUser: CreateUserUseCase,
    private readonly getAllUsers: GetAllUsersUseCase,
    private readonly getUserById: GetUserByIdUseCase,
    private readonly updateUser: UpdateUserUseCase,
    private readonly deleteUser: DeleteUserUseCase,
    private readonly confirmUser: ConfirmUserUseCase,
    private readonly loginUser: LoginUserUseCase,
    private readonly getProfile: GetProfileUseCase,
    private readonly logOut: LogOutUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateUserDto) {
    return this.createUser.execute(dto);
  }

  @Get()
  findAll() {
    return this.getAllUsers.execute();
  }

  @Get('me')
  @UseGuards(CognitoAuthGuard)
  getMe(@CurrentUser() user: { email: string; name: string }) {
    return this.getProfile.execute(user.email);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.getUserById.execute(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.updateUser.execute(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.deleteUser.execute(id);
  }

  @Post('confirm')
  @HttpCode(HttpStatus.OK)
  confirm(@Body() dto: ConfirmUserDto) {
    return this.confirmUser.execute(dto.email, dto.code);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() dto: LoginUserDto) {
    return this.loginUser.execute(dto.email, dto.password);
  }

  @Post('logout')
  @HttpCode(HttpStatus.NO_CONTENT)
  logout(@Body() dto: LogOutDto) {
    return this.logOut.execute(dto.refreshtoken);
  }
}
