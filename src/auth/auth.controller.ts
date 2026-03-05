import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, SetMetadata } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto, LoginUserDto } from './dto';
import { AuthGuard } from '@nestjs/passport';
import { getUser } from './decorators/get-user.decorator';
import { User } from './entities/user.entity';
import { RawHeaders } from './decorators/raw-headers.decorator';
import { Auth } from './decorators';
import { ValidRoles } from './interfaces/valid-roles.interface';
import { ApiResponse, ApiTags } from '@nestjs/swagger';


@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('register')
  @ApiResponse({status: 200, description: 'User was created', type: User})
  @ApiResponse({status: 400, description: 'bad request'})
  create(@Body() createUserDto: CreateUserDto) {
    return this.authService.create(createUserDto);
  }

  @Post('login')
  login(@Body() loginUserDto: LoginUserDto) {
    return this.authService.login(loginUserDto);
  }


  @Get('private')
  // @SetMetadata('roles', ['admin', 'super-user'])
  //@RoleProtected(ValidRoles.superUser, ValidRoles.admin)
  //@UseGuards(AuthGuard(), UserRoleGuard)
  @Auth(ValidRoles.superUser) // Esto es un decorador personalizado que combina los anteriores
  testingAuthRoute(
    @getUser() user: User,
    @getUser('email') userEmail: string,
    @RawHeaders() rawHeaders: string[]
  ) {
    return {
      message: 'This is a protected route, you should see this only if you are authenticated',
      user,
      userEmail,
      rawHeaders,
    };
  }

  @Get('check-status')
  @Auth(ValidRoles.user)
  checkAuthStatus(@getUser() user: User){
    return this.authService.checkAuthStatus(user);
  }
}
