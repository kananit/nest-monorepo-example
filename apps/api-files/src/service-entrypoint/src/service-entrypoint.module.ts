import { Module } from '@nestjs/common';

import { MinioModule } from '@app/module-minio';
import { SwaggerAdapterModule } from '../../adapters/http-adapter/src/module';
import { InternalApplicationModule } from '../../core/application-module/src';

@Module({
  imports: [
    InternalApplicationModule.register(),
    MinioModule.register(),
    SwaggerAdapterModule.register(),
  ],
})
export class ServiceEntrypointModule {}
