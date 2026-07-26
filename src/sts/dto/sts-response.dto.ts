import { IsString } from 'class-validator';

/**
 * STS 临时凭证响应 DTO
 * 符合阿里云 Credentials 工具 URI 响应协议
 */
export class StsCredentialsDto {
  @IsString()
  Code: string = 'Success';

  @IsString()
  AccessKeyId!: string;

  @IsString()
  AccessKeySecret!: string;

  @IsString()
  SecurityToken!: string;

  @IsString()
  Expiration!: string;
}
