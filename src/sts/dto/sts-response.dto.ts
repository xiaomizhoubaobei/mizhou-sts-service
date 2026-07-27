/**
 * STS 临时凭证响应 DTO
 * 符合阿里云 Credentials 工具 URI 响应协议
 */
export class StsCredentialsDto {
  Code: string = 'Success';

  AccessKeyId: string = '';

  AccessKeySecret: string = '';

  SecurityToken: string = '';

  Expiration: string = '';
}
