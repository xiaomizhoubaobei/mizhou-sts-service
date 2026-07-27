import { registerAs } from '@nestjs/config';
import {
  AccessKeyId,
  AccessKeySecret,
  RamRoleArn,
  BucketName,
  SessionName,
} from '../common/types/branded.type';

/**
 * 阿里云 OSS 配置注册
 * 从环境变量读取并转换为品牌类型
 */
export const aliOssConfig = registerAs('aliOss', () => {
  // 硬编码 RAM Role ARN（解决阿里云STS域名限制问题）
  const ramRoleArn = 'acs:ram::1415650618838222:role/mzapi';

  // 验证 RAM Role ARN 格式
  const arnPattern = /^acs:ram::\d+:role\/.+/;
  if (!arnPattern.test(ramRoleArn)) {
    throw new Error(
      `ALI_RAM_ROLE_ARN 格式无效: ${ramRoleArn}，期望格式: acs:ram::<账号ID>:role/<角色名>`,
    );
  }

  // 验证 Bucket 名称
  const bucketName = process.env.STS_ALLOWED_BUCKET || 'MZAPI';
  const bucketPattern = /^[a-z0-9-]+$/i;
  if (!bucketPattern.test(bucketName)) {
    throw new Error(`STS_ALLOWED_BUCKET 格式无效: ${bucketName}`);
  }

  return {
    accessKeyId: process.env.ALI_ACCESS_KEY_ID as AccessKeyId,
    accessKeySecret: process.env.ALI_ACCESS_KEY_SECRET as AccessKeySecret,
    ramRoleArn: ramRoleArn as RamRoleArn,
    durationSeconds: parseInt(process.env.STS_DURATION_SECONDS || '3600', 10),
    sessionName: (process.env.STS_SESSION_NAME || 'mizhou-session') as SessionName,
    allowedBucket: bucketName as BucketName,
  };
});
