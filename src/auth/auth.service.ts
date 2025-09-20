import { HttpException, HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { User } from 'src/users/users.model';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {

  constructor(
    private usersService: UsersService,
    private jwtService: JwtService
  ) {}

  async login(userDto: CreateUserDto) {
    const user = await this.validateUser(userDto);
    return this.generateToken(user);
  }

  async register(userDto: CreateUserDto) {
    const userByEmail = await this.usersService.getUserByEmail(userDto.email);
    if(userByEmail) {
      throw new HttpException("User with such email already exists", HttpStatus.BAD_REQUEST);
    }

    const hashedPassword = await bcrypt.hash(userDto.password, 3);
    const user = await this.usersService.createUser({...userDto, password: hashedPassword});
    await user.save();
    return this.generateToken(user);
  }

  private async generateToken(user: User) {
    const payload = {email: user.email, id: user.id, roles: user.roles}
    return {
      token: this.jwtService.sign(payload)
    }
  }

  private async validateUser(userDto: CreateUserDto) {
    const user = await this.usersService.getUserByEmail(userDto.email);
    if(!user) {
      throw new HttpException("User cannot be found", HttpStatus.BAD_REQUEST);
    }
    const passwordEquals = await bcrypt.compare(userDto.password, user.password);
    if(passwordEquals) {
      return user;
    } else {
      throw new UnauthorizedException({message: "Wrong email or password"});
    }
  }
}
