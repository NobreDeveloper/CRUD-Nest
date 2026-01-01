import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateTaskDto {
  @IsString({ message: 'O nome precisa ser um texto' })
  @MinLength(5)
  @IsNotEmpty()
  readonly name: string;

  @IsString({ message: 'O nome precisa ser um texto' })
  @MinLength(5)
  @IsNotEmpty()
  readonly description: string;
}
