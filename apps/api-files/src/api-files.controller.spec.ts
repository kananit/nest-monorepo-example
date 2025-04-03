import { Test, TestingModule } from '@nestjs/testing';
import { ApiFilesController } from './api-files.controller';
import { ApiFilesService } from './api-files.service';

describe('ApiFilesController', () => {
  let apiFilesController: ApiFilesController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ApiFilesController],
      providers: [ApiFilesService],
    }).compile();

    apiFilesController = app.get<ApiFilesController>(ApiFilesController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(apiFilesController.getHello()).toBe('Hello World!');
    });
  });
});
