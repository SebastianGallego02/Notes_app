import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { PrismaService } from 'src/prisma.service';

export type User = any;

@Injectable()
export class UsersService {

    constructor(
      private prisma: PrismaService
    ) {
    }

  async findOne(username: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { username }
    });
  }
  
  async findAll(): Promise<User[]> {
    return this.prisma.user.findMany();
  }
  
  async create(createUserDto: CreateUserDto) {
    const { username, email, password } = createUserDto;

    
    return await this.prisma.user.create({
        data: {
          username: username,
          email: email,
          password: password
        }
      });
    }
}
