import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as OSS from 'ali-oss';
import { StsCredentialsDto } from './dto/sts-response.dto';
import { AliOssAssumeRoleResult } from './types/ali-oss-sts.type';

/**
 * STS 服务
 * 负责调用阿里云 OSS STS 服务获取临时凭证
 */
@Injectable()
export class StsService {
  constructor(private readonly configService: ConfigService) {}

  /**
   * 获取阿里云 STS 临时凭证
   * @returns STS 临时凭证 DTO
   */
  async getStsCredentials(): Promise<StsCredentialsDto> {
    const accessKeyId = this.configService.get<string>('aliOss.accessKeyId');
    const accessKeySecret = this.configService.get<string>('aliOss.accessKeySecret');
    const ramRoleArn = this.configService.get<string>('aliOss.ramRoleArn');
    const durationSeconds = this.configService.get<number>('aliOss.durationSeconds', 3600);
    const sessionName = this.configService.get<string>('aliOss.sessionName', 'mizhou-session');

    if (!accessKeyId || !accessKeySecret || !ramRoleArn) {
      throw new Error('阿里云 OSS 配置不完整，请检查环境变量');
    }

    // 创建 STS 客户端
    const sts = new OSS.STS({
      accessKeyId,
      accessKeySecret,
    });

    // 构建权限策略（可选：限制特定 Bucket 的上传权限）
    // 当前使用空字符串表示使用角色的全部权限
    // 如需限制，可取消注释以下 policy 并传入 assumeRole
    /*
    const policy = JSON.stringify({
      Statement: [
        {
          Effect: 'Allow',
          Action: ['oss:PutObject'],
          Resource: [`acs:oss:*:*:${this.configService.get<string>('aliOss.allowedBucket')}/*`],
        },
      ],
      Version: '1',
    });
    */

    // 调用 assumeRole 获取临时凭证
    const result: AliOssAssumeRoleResult = await sts.assumeRole(
      ramRoleArn,
      sessionName,
      durationSeconds,
      '', // policy 为空字符串时使用角色的全部权限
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
