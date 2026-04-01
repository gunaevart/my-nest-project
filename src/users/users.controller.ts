import { Body, Controller, Post, Put } from '@nestjs/common';
import { UsersService } from './users.service';
import { BanUserDto, CreateUserDTO } from './dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body() data: CreateUserDTO): CreateUserDTO {
    return data;
  }

  @Put(':id')
  update(@Body() data: CreateUserDTO): CreateUserDTO {
    return data;
  }

  @Post(':id/ban')
  ban(@Body() data: BanUserDto): BanUserDto {
    return data;
  }
}
