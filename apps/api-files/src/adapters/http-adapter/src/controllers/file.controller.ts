import { Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { FileService } from '../../../../core/application-module/src';
import { SUCSESS_UPLOAD_FILE } from '../constants';
import { FileDto } from '../dto';

@Controller('v1/files')
@ApiTags('Структура 3D моделей')
export class FileController {
  constructor(private readonly fileService: FileService) {}

  @Post('/upload')
  @UseInterceptors(FileInterceptor('file'))
  @ApiOperation({ summary: 'Сохранить файл на minio' })
  @ApiOkResponse(SUCSESS_UPLOAD_FILE)
  @ApiBody({
    description: 'Выберите файл для загрузки',
    type: FileDto,
  })
  // @ApiNotFoundResponse(NOT_FOUND_FILE_RESPONSE)
  @ApiConsumes('multipart/form-data')
  async uploadFile(@UploadedFile() file: Express.Multer.File) {
    await this.fileService.uploadFile(file);
    return { message: SUCSESS_UPLOAD_FILE.description };
  }
}
