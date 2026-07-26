import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';

/**
 * 应用启动入口
 */
async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  // 启用全局请求验证管道
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  // 注册全局异常过滤器
  app.useGlobalFilters(new AllExceptionsFilter());

  const port = 8000;
  await app.listen(port);

  console.log(`芈周 STS 服务已启动，监听端口: ${port}`);
}

bootstrap();
