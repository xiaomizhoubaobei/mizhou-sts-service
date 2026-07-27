import { Module } from '@nestjs/common';
import { StsModule } from './sts/sts.module';

/**
 * 根模块
 */
@Module({
  imports: [StsModule],
})
export class AppModule {}
