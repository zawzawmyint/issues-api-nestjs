import { PartialType } from '@nestjs/mapped-types';

import { IsOptional, IsString, IsEnum } from 'class-validator';
import { CreateUserDto } from '../create-user.dto/create-user.dto';
import { UserRole } from '@prisma/client';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;
}
