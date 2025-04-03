import { DynamicModule } from '@nestjs/common';

import { FileService } from '../services';

export class InternalApplicationModule {
  static register(): DynamicModule {
    return {
      global: true,
      module: InternalApplicationModule,
      providers: [FileService],
      exports: [FileService],
    };
  }
}
