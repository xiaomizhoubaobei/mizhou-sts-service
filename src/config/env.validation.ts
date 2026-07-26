import {
  IsString,
  IsNumber,
  IsOptional,
  Min,
  Max,
  validateSync,
} from 'class-validator';
import { plainToInstance } from 'class-transformer';

/**
 * 环境变量验证类
 * 用于校验运行时所需的环境变量配置
 */
class EnvironmentVariables {
  @IsString()
  ALI_ACCESS_KEY_ID!: string;

  @IsString()
  ALI_ACCESS_KEY_SECRET!: string;

  @IsString()
  ALI_RAM_ROLE_ARN!: string;

  @IsNumber()
  @Min(900)
  @Max(43200)
  @IsOptional()
  STS_DURATION_SECONDS: number = 3600;

  @IsString()
  @IsOptional()
  STS_SESSION_NAME: string = 'mizhou-session';

  @IsString()
  @IsOptional()
  STS_ALLOWED_BUCKET: string = 'MZAPI';
}

/**
 * 验证环境变量
 * @returns 验证后的环境变量对象
 * @throws Error 当验证失败时抛出
 */
export function validateEnv(config: Record<string, unknown>): EnvironmentVariables {
  const validatedConfig = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });

  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    throw new Error(
      `环境变量验证失败: ${errors.map((e) => Object.values(e.constraints || {}).join(', ')).join('; ')}`,
    );
  }

  return validatedConfig;
}
