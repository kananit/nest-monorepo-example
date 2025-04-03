import { DynamicModule, Module } from '@nestjs/common';
import { FileController } from '../controllers';

@Module({})
export class SwaggerAdapterModule {
  static register(): DynamicModule {
    return {
      global: true,
      module: SwaggerAdapterModule,
      controllers: [FileController],
    };
  }
}
