import { Injectable } from '@nestjs/common';

@Injectable()
export class FileService {
  constructor() {}

  async uploadFile(file: Express.Multer.File) {
    console.log(file);
    return null;
  }
}
