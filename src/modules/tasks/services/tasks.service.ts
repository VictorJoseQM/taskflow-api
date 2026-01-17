import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from '../entities/task.entity';
import { CreateTaskDto } from '../dto/create-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepo: Repository<Task>,
  ) {}

  async findAll(): Promise<Task[]> {
    return this.taskRepo.find({
      order: { createdAt: 'DESC' },
    });
  }

  async create(data: CreateTaskDto): Promise<Task> {
    const task = this.taskRepo.create(data);
    return this.taskRepo.save(task);
  }

  async toggleStatus(id: string): Promise<Task> {
    const task = await this.taskRepo.findOneBy({ id });

    if (!task) {
      throw new NotFoundException(`Tarefa com ID ${id} não encontrada`);
    }

    task.isCompleted = !task.isCompleted;
    return this.taskRepo.save(task);
  }

  async remove(id: string): Promise<void> {
    const result = await this.taskRepo.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Tarefa com ID ${id} não encontrada`);
    }
  }
}
