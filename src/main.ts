import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';

/**
 * 应用启动入口
 */
async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  // 注册全局异常过滤器
  app.useGlobalFilters(new AllExceptionsFilter());

  const port = 8000;
  await app.listen(port);

  console.log(`芈周 STS 服务已启动，监听端口: ${port}`);
}

bootstrap();
