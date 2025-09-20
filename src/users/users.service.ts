import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { User } from './users.model';
import { InjectModel } from '@nestjs/sequelize';
import { CreateUserDto } from './dto/create-user.dto';
import { RolesService } from 'src/roles/roles.service';
import { Role } from 'src/roles/roles.model';
import { AssignRoleDto } from './dto/assign-role.dto';
import { BanUserDto } from './dto/ban-user.dto';

@Injectable()
export class UsersService {

  constructor(
    @InjectModel(User) private usersRepository: typeof User,
    private rolesService: RolesService
  ) {}

  async createUser(dto: CreateUserDto) {
    const user = await this.usersRepository.create(dto);
    console.log(user)
    let role = await this.rolesService.getRoleByValue("USER");
    if(!role) {
      role = await this.rolesService.createRole({
        value: process.env.USER_ROLE_VALUE || "USER",
        description: "Just a user"
      })
    }
    await user.$set("roles", [role!.id]);
    user.roles = [role];
    return user;
  }

  async getAllUsers() {
    const users = await this.usersRepository.findAll({include: {model: Role}});
    return users;
  }

  async getUserByEmail(email: string) {
    const user = await this.usersRepository.findOne({where: {email}, include: {model: Role}});
    return user;
  }

  async assignRole(dto: AssignRoleDto) {
    const user = await this.usersRepository.findByPk(dto.id);
    const role = await this.rolesService.getRoleByValue(dto.value);
    if(role && user) {
      await user.$add("role", role.id);
      return dto;
    }
    throw new HttpException("User or Role not found", HttpStatus.NOT_FOUND);
  }

  async banUser(dto: BanUserDto) {
    const user = await this.usersRepository.findByPk(dto.id);
    if(user) {
      user.banned = true;
      user.banReason = dto.banReason;
      await user.save();
      return user;
    }
    throw new HttpException("User not found", HttpStatus.NOT_FOUND);
  }
}
