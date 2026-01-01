import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  private tasks: Task[] = [
    {
      id: 1,
      name: 'Pablo',
      description: 'Teste',
      completed: false,
    },
  ];

  listAll() {
    return this.tasks;
  }

  findOne(id: number) {
    const task = this.tasks.find((task) => task.id === id);

    if (task) return task;

    throw new HttpException('Essa tarefa não existe', HttpStatus.NOT_FOUND);
  }

  create(createTaskDto: CreateTaskDto) {
    const newId = this.tasks.length + 1;

    const newTask = {
      id: newId,
      ...createTaskDto,
      // Bloco abaixo não existia, por que foi inserido?
      // 1- ao criar, o intuito é iniciar como false e então ser alterado no futuro quando completo.
      // 2- agora o body é regrado pela DTO, que por sua vez não inicia a propriedade completed, mas a entidade Task a requer, então...
      // o conflito em questão é entre DTO x Task <entidade>
      completed: false,
    };

    this.tasks.push(newTask);

    return newTask;
  }

  update(id: number, updateTaskDto: UpdateTaskDto) {
    const taskIndex = this.tasks.findIndex((task) => task.id === id);

    if (taskIndex < 0) {
      throw new HttpException('Tarefa não encontrada', HttpStatus.NOT_FOUND);
    }

    const taskItem = this.tasks[taskIndex];

    this.tasks[taskIndex] = {
      ...taskItem,
      ...updateTaskDto,
    };

    return 'Atualizado com sucesso';
  }

  delete(id: number) {
    const taskIndex = this.tasks.findIndex((task) => task.id === id);

    if (taskIndex < 0) {
      throw new HttpException('Tarefa não encontrada', HttpStatus.NOT_FOUND);
    }

    this.tasks.splice(taskIndex, 1);

    return 'Excluido com sucesso';
  }
}
