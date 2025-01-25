  import { Module } from '@nestjs/common';
  import { UsersService } from './users.service';
  import { PrismaService } from 'src/prisma.service';
  import { AuthModule } from 'src/auth/auth.module';
import { UsersController } from './users.controller';

  @Module({
    providers: [UsersService, PrismaService],
    exports: [UsersService],
    imports: [],
    controllers: [UsersController]
  })
export class UsersModule {}
