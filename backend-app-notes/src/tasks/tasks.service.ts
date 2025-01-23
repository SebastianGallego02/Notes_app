import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { Category } from 'src/categories/entities/category.entity';
import { PrismaService } from 'src/prisma.service';


@Injectable()
export class TasksService {

  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,

    private prisma: PrismaService
  ) {
  }

  async create(createTaskDto: CreateTaskDto) {
    const { category: categoryName, ...taskData } = createTaskDto;

    const baseTaskData = {
      description: taskData.description,
      active: taskData.active ?? true,
      completed: taskData.completed ?? false,
      archived: taskData.archived ?? false,
    };
  
    // Si no hay categoría, creamos la tarea simple
    if (!categoryName) {
      return await this.prisma.task.create({
        data: baseTaskData
      });
    }
  
    const category = await this.prisma.category.findUnique({
      where: { name: categoryName }
    });
  
    if (!category) {
      throw new BadRequestException('Category not found');
    }
  
    return await this.prisma.task.create({
      data: {
        ...baseTaskData,
        category: {
          connect: { id: category.id }
        }
      },
      include: { category: true }
    });
  }



  async findAll() {
    return await this.prisma.task.findMany({
      include: {
        category: true
      }
    });
  }

 async findOne(id: number) {
    const task = await this.prisma.task.findUnique({
      where: { id },
      include: {
        category: true
      }
    });

    if (!task) {
      throw new BadRequestException('Task not found');
    }
    return task;
  }

  async update(id: number, updateTaskDto: UpdateTaskDto) {
    const { category: categoryName, ...taskData } = updateTaskDto;

    // Verificar si la tarea existe
    const existingTask = await this.prisma.task.findUnique({
      where: { id }
    });

    if (!existingTask) {
      throw new BadRequestException('Task not found');
    }

    // Preparar los datos de actualización
    const updateData: any = { ...taskData };

    // Si se proporciona una categoría, verificar y conectar
    if (categoryName) {
      const category = await this.prisma.category.findUnique({
        where: { name: categoryName.name }
      });

      if (!category) {
        throw new BadRequestException('Category not found');
      }

      updateData.category = {
        connect: { id: category.id }
      };
    }

    return await this.prisma.task.update({
      where: { id },
      data: updateData,
      include: {
        category: true
      }
    });
  }

  async remove(id: number) {
    const task = await this.prisma.task.findUnique({
      where: { id }
    });

    if (!task) {
      throw new BadRequestException('Task not found');
    }

    return await this.prisma.task.delete({
      where: { id }
    });
  }
}
