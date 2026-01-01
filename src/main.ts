import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Pipe trabalha na validação e transformação de dados assegurando a tipagem. Benefício disso é segurança na comunicação de dados.
  // Essa implementação nesse local específico faz a propriedade ser usada globalmente, tipo o app.use(express.json())
  app.useGlobalPipes(
    new ValidationPipe({
      // Ignora chaves extras que o Dto não esta esperando
      // CreateTaskDto tem somente "name" e "description", se eu enviar "endereco" ele vai ser ignorado.
      whitelist: true,
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
