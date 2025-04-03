import { Module } from '@nestjs/common';

import { SwaggerAdapterModule } from '../../adapters/http-adapter/src/module';
import { InternalApplicationModule } from '../../core/application-module/src';

@Module({
  imports: [InternalApplicationModule.register(), SwaggerAdapterModule.register()],
})
export class ServiceEntrypointModule {}
