import { 
  MinLength, 
  IsString, 
  IsOptional 
} from "class-validator";

export class CreateTaskDto {

  @IsString()
  @MinLength(1)
  description: string;

  @IsString()
  @IsOptional()
  category?: string;

  @IsOptional()
  active?: boolean;

  @IsOptional()
  completed?: boolean;
  
  @IsOptional()
  archived?: boolean;

  @IsOptional()
  createdAt?: string;
  
  @IsOptional()
  updatedAt?: string;

  @IsOptional()
  id?: string;
}
