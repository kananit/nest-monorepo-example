import { Injectable } from '@nestjs/common';

@Injectable()
export class ApiFilesService {
  getHello(): string {
    return 'Hello World!';
  }
}
