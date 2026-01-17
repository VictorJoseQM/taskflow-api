import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateTaskDto {
  @IsNotEmpty({ message: 'O título não pode ser vazio' })
  @IsString()
  @MinLength(3, { message: 'A tarefa precisa ter pelo menos 3 caracteres' })
  title: string;
}
