import { Module } from '@nestjs/common';
import { ApiFilesController } from './api-files.controller';
import { ApiFilesService } from './api-files.service';

@Module({
  imports: [],
  controllers: [ApiFilesController],
  providers: [ApiFilesService],
})
export class ApiFilesModule {}
