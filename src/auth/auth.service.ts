import { BadRequestException, Injectable, InternalServerErrorException, Logger, UnauthorizedException } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';
import { CreateUserDto, LoginUserDto } from './dto';
import { JwtPayload } from './interfaces/jwt-payload.interface';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {

  private readonly logger = new Logger(AuthService.name);
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    private readonly jwtService: JwtService
  ) {}

  async create(createUserDto: CreateUserDto) {
    try{
      const { password, ...userDetails } = createUserDto;

      const user = this.userRepository.create({
        ...userDetails,
        password: bcrypt.hashSync(password, 10)
      });

      await this.userRepository.save(user);
      this.logger.log(`User created successfully with email: ${user.email}`);
      return {
        ...user,
        token: this.getJwtToken({id: user.id })
      };
      
    }catch(error){
      this.handleDbErrors(error);
    }
  }

  async login(loginUserDto: LoginUserDto) {
    const { email, password } = loginUserDto;

    const user = await this.userRepository.findOne({
      where: { email },
      select: { email: true, password: true, id: true }
    });

    if(!user)
      throw new UnauthorizedException('Invalid credentials');

    if(!bcrypt.compareSync(password, user.password))
      throw new UnauthorizedException('Invalid credentials');

      return {
        ...user,
        token: this.getJwtToken({ id: user.id })
      };
  }

  private getJwtToken(payload: JwtPayload){
    const token = this.jwtService.sign(payload);
    return token;
  }

  checkAuthStatus(user: User){
    const {id, email, password} = user;
    console.log(user)
    return{
      id: id,
      email: email,
      password: password,
      token: this.getJwtToken({id})
    }
  }

  private handleDbErrors(error:any){
    if(error.code === '23505')
      throw new BadRequestException(error.detail);
    
    this.logger.error('Unexpected error, check server logs');
    throw new InternalServerErrorException('Please check server logs');
    
  }
}
