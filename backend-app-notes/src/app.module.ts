import { Module } from '@nestjs/common';
import { TasksModule } from './tasks/tasks.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriesModule } from './categories/categories.module';
import { CategoriesService } from './categories/categories.service';
import { PrismaService } from './prisma.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3310,
      username: 'gaselo',
      password: 'root',
      database: 'notes',
      autoLoadEntities: true,
      synchronize: true
    }),
    TasksModule,
    CategoriesModule,
    AuthModule,
    UsersModule
  ],
  controllers: [],
  providers: [CategoriesService, PrismaService],
})
export class AppModule {}
