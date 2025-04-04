import { Controller, Delete, Post, Query, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { FileService } from '../../../../core/application-module/src';
import { SUCSESS_DELETE_FILE, SUCSESS_UPLOAD_FILE } from '../constants';
import { FileDto } from '../dto';

@Controller('v1/files')
@ApiTags('Структура 3D моделей')
export class FileController {
  constructor(private readonly fileService: FileService) {}

  @Delete()
  @ApiOperation({ summary: 'Удалить файл с minio' })
  @ApiOkResponse(SUCSESS_DELETE_FILE)
  async deleteFile(@Query('path') path: string) {
    await this.fileService.deleteFile(path);
    return { message: SUCSESS_DELETE_FILE.description };
  }

  @Post('/upload')
  @UseInterceptors(FileInterceptor('file'))
  @ApiOperation({ summary: 'Сохранить файл на minio' })
  @ApiOkResponse(SUCSESS_UPLOAD_FILE)
  @ApiBody({
    description: 'Выберите файл для загрузки',
    type: FileDto,
  })
  @ApiConsumes('multipart/form-data')
  async uploadFile(@UploadedFile() file: Express.Multer.File) {
    const path = await this.fileService.uploadFile(file);
    return { path, message: SUCSESS_UPLOAD_FILE.description };
  }
}
