import { 
  MinLength, 
  IsString, 
  IsOptional 
} from "class-validator";

export class CreateUserDto {

  @IsString()
  @MinLength(1)
  username: string;

  @IsString()
  email: string;

  @IsString()
  password: string;

  @IsOptional()
  createdAt?: string;
  
  @IsOptional()
  updatedAt?: string;

  @IsOptional()
  id?: string;
}
