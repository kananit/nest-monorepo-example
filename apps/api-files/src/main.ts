import { NestFactory } from '@nestjs/core';
import { ApiFilesModule } from './api-files.module';

async function bootstrap() {
  const app = await NestFactory.create(ApiFilesModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
