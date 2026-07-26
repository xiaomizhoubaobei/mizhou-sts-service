import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { StsModule } from './sts/sts.module';
import { aliOssConfig } from './config/ali-oss.config';

/**
 * 根模块
 */
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [aliOssConfig],
    }),
    StsModule,
  ],
})
export class AppModule {}
