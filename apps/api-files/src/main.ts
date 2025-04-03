import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ServiceEntrypointModule } from './service-entrypoint/src';

async function bootstrap() {
  const app = await NestFactory.create(ServiceEntrypointModule);
  app.useGlobalPipes(new ValidationPipe());

  const config = new DocumentBuilder()
    .setTitle('API для загрузки файлов на minio')
    .setDescription('API для загрузки файлов на minio')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document, {
    swaggerOptions: { defaultModelsExpandDepth: -1 },
  });

  await app.listen(process.env.PORT_API ?? 5050);
}
bootstrap();
