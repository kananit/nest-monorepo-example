import { Controller, Get } from '@nestjs/common';
import { ApiFilesService } from './api-files.service';

@Controller()
export class ApiFilesController {
  constructor(private readonly apiFilesService: ApiFilesService) {}

  @Get()
  getHello(): string {
    return this.apiFilesService.getHello();
  }
}
