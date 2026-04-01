import { UserRole } from './user-role';
import { IsEmail, IsEnum, Length } from 'class-validator';

export class CreateUserDTO {
  @IsEmail()
  email: string;

  @Length(3, 50)
  firstName: string;

  @Length(3, 50)
  lastName: string;

  @IsEnum(UserRole)
  role: UserRole;
}
