import { Injectable } from '@nestjs/common';
import * as OSS from 'ali-oss';
import { StsCredentialsDto } from './dto/sts-response.dto';
import { AliOssAssumeRoleResult } from './types/ali-oss-sts.type';

/**
 * STS 服务
 * 负责调用阿里云 OSS STS 服务获取临时凭证
 */
@Injectable()
export class StsService {
  // 硬编码 AccessKey 凭证（解决阿里云STS域名限制问题）
  private readonly accessKeyId = 'LTAI5tAgjLXoi953muAwL9F2';
  private readonly accessKeySecret = 'Sp875taEB9QsDnrsG9xcSE9k1cqvv2';
  private readonly ramRoleArn = 'acs:ram::1415650618838222:role/mzapi';
  private readonly sessionName = 'mizhou-session';
  private readonly durationSeconds = 3600;

  /**
   * 获取阿里云 STS 临时凭证
   * @returns STS 临时凭证 DTO
   */
  async getStsCredentials(): Promise<StsCredentialsDto> {
    // 创建 STS 客户端
    const sts = new OSS.STS({
      accessKeyId: this.accessKeyId,
      accessKeySecret: this.accessKeySecret,
    });

    // 调用 assumeRole 获取临时凭证
    // 注意：ali-oss assumeRole 签名是 (role, policy, expiration, session)
    const result: AliOssAssumeRoleResult = await sts.assumeRole(
      this.ramRoleArn,
      '', // policy 为空时使用角色的全部权限
      this.durationSeconds,
      this.sessionName,
    );

    return {
      Code: 'Success',
      AccessKeyId: result.credentials.AccessKeyId,
      AccessKeySecret: result.credentials.AccessKeySecret,
      SecurityToken: result.credentials.SecurityToken,
      Expiration: result.credentials.Expiration,
    };
  }
}
