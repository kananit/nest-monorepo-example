import { MinioService } from '@app/module-minio';
import { MINIO_EXCEPTION } from '@app/module-minio/exceptions';
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import * as assert from 'assert';

@Injectable()
export class FileService {
  constructor(private readonly minioService: MinioService) {}

  async deleteFile(path: string) {
    try {
      await this.minioService.deleteS3File(path);
    } catch (error) {
      if (error.message.includes(MINIO_EXCEPTION.NOT_FOUND_FILE)) {
        throw new NotFoundException(error.message);
      }
      throw new BadRequestException(error.message);
    }
  }

  async uploadFile(file: Express.Multer.File, directory = 'test') {
    const maxSizeInBytes = 50 * 1024 * 1024; // 50MB example
    assert.ok(file.buffer?.length <= maxSizeInBytes, 'File exceeds maximum size');
    const fileName = file.originalname ?? 'empty_name';
    const mimetype = file.mimetype;
    const path = `${directory}/${fileName}`;
    try {
      await this.minioService.uploadFile(path, file.buffer, mimetype);
      return path;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }
}
