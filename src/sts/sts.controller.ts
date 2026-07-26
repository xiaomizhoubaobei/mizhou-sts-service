import { Controller, Get } from '@nestjs/common';
import { StsService } from './sts.service';
import { StsCredentialsDto } from './dto/sts-response.dto';

/**
 * STS 控制器
 * 提供获取阿里云 STS 临时凭证的 HTTP 接口
 */
@Controller('sts')
export class StsController {
  constructor(private readonly stsService: StsService) {}

  /**
   * 获取 STS 临时凭证
   * @returns STS 临时凭证
   */
  @Get()
  async getStsCredentials(): Promise<StsCredentialsDto> {
    return this.stsService.getStsCredentials();
  }
}
