/**
 * 阿里云 OSS AssumeRole 结果类型定义
 */

export interface AliOssCredentials {
  AccessKeyId: string;
  AccessKeySecret: string;
  SecurityToken: string;
  Expiration: string;
}

export interface AliOssAssumedRoleUser {
  Arn: string;
  AssumedRoleId: string;
}

export interface AliOssAssumeRoleResult {
  credentials: AliOssCredentials;
  assumedRoleUser?: AliOssAssumedRoleUser;
}
