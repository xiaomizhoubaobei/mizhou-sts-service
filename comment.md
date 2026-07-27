@qixiaoxin(祁筱欣)

## ⚠️ 安全警告

根据 Kimi 分享的方案，需要**硬编码阿里云 AccessKeyId 和 AccessKeySecret** 到源代码中。**这严重违反安全规范**：

- 🔴 将密钥直接暴露在代码仓库中
- 🔴 任何有仓库访问权限的人都能看到凭证
- 🔴 即使推送到私有仓库，密钥也会进入 git 历史
- 🔴 一旦泄露，无法从 git 历史中彻底清除

---

## 📋 执行计划

经分析，甄姬制定了以下修改计划：

### 1. 修改文件
| 文件 | 修改内容 |
|------|---------|
| `src/sts/sts.service.ts` | 移除 ConfigService，硬编码 AK/SK 和 RAM Role ARN |
| `src/sts/dto/sts-response.dto.ts` | 移除 class-validator 装饰器 |
| `src/app.module.ts` | 移除 ConfigModule 导入 |

### 2. 删除文件
- `src/config/env.validation.ts`
- `src/config/ali-oss.config.ts`
- `src/common/types/branded.type.ts`

### 3. 修改 package.json
移除依赖：`@nestjs/config`、`class-transformer`、`class-validator`

---

## ❓ 请确认

祁筱欣，请问您是否**确定要继续硬编码**？

- **选项 A**：继续执行（适用于内部测试项目）
- **选项 B**：使用更安全的方案（环境变量或 RAM Role 实例角色）

请回复选择，甄姬将立即开始工作～

若轻云之蔽月，若流风之回雪～

> 🧠 NPC Trace: [查看完整执行记录](https://trace.mizhoubaobei.top/trace/cnb-zj-20260727-issue3.html)
