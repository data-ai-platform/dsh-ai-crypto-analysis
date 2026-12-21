# AI Crypto Analysis

[English](https://github.com/data-ai-platform/dsh-ai-crypto-analysis/blob/main/README.md) · [Mac ZIP](https://github.com/data-ai-platform/dsh-ai-crypto-analysis/releases/download/v0.2.3/dsh-ai-crypto-analysis-0.2.3-mac.zip) · [DSH .tgz](https://github.com/data-ai-platform/dsh-ai-crypto-analysis/releases/download/v0.2.3/dsh-ai-crypto-analysis-0.2.3.tgz)

BTC 和 ETH 的涨跌有多同步？把 SOL 和 BNB 也放进同一个 90 天窗口，在卡片里切换归一化走势、回撤、相关性和成交额。

> 对比 BTC、ETH、SOL 和 BNB 最近 90 天的收益率、波动率、最大回撤和成交量变化，绘制归一化价格走势图、相关性热力图和回撤曲线。

[![四个币种的 90 日表现](https://raw.githubusercontent.com/data-ai-platform/dsh-ai-crypto-analysis/main/assets/tour-zh.gif)](https://raw.githubusercontent.com/data-ai-platform/dsh-ai-crypto-analysis/main/assets/comparison-zh.png)

[价格走势](https://raw.githubusercontent.com/data-ai-platform/dsh-ai-crypto-analysis/main/assets/comparison-zh.png) · [相关性热力图](https://raw.githubusercontent.com/data-ai-platform/dsh-ai-crypto-analysis/main/assets/correlation-zh.png) · 历史示例 2026-09-22 – 2026-12-20

## 开始使用

需要 DeepSeek Harness 0.3 和云端账号。**分析问题会发送至云端，可能消耗账号额度。** 浏览器和 DSH 需要运行在同一台电脑上。

1. **Mac 桌面版**先启动一次 DSH，退出后解压 [Mac 安装包](https://github.com/data-ai-platform/dsh-ai-crypto-analysis/releases/download/v0.2.3/dsh-ai-crypto-analysis-0.2.3-mac.zip)，在解压目录中运行 `bash install.command`。安装脚本会备份桌面配置。也可以下载 [插件包](https://github.com/data-ai-platform/dsh-ai-crypto-analysis/releases/download/v0.2.3/dsh-ai-crypto-analysis-0.2.3.tgz)，在 DSH 中通过本地路径安装。两种方式任选其一。
2. 重启 DSH，打开「插件 → AI Crypto Analysis → 登录授权」，在浏览器中完成登录。
3. 发送上面的示例。对话打开时，卡片每 12 秒检查一次进度。离开对话后，云端仍会继续分析。
4. 在卡片里切换图表，点击图片放大。点击「查看完整报告」进入原会话，核对计算口径或继续追问。

## 再试两个问题

- 比较 BTC/USDT 和 ETH/USDT 最近 30 个完整 UTC 自然日的表现，绘制起点为 100 的走势，标出各自的最大回撤。
- 继续分析这两个交易对，把最近 7 天的日均成交额和此前 7 天对比，注明日期和单位。

## 如何读懂结果

使用 Crypto Daily Trading Data 中的 Binance 现货日线。示例采用 USDT 交易对和已结束的 UTC 自然日。比较前请确认交易所、计价币种和最后一个完整日期。 历史数据仅供研究，插件不提供实时行情，也不能下单。

卡片在本地从云端报告中提取摘要。时间序列优先显示最近记录，图表数量取决于报告。界面支持中英文，其他语言默认英文。云端正文和图表文字可能与界面语言不同。

## 常见问题

- **刷新暂停了？** 20 分钟后可手动刷新。提交中断时先查看原会话，避免重复扣费。
- **图表或指标没出现？** 先打开完整报告，确认是否有对应数据。网络无法访问图表时也可以通过原会话查看。
- **登录失败？** 请在运行 DSH 的电脑上完成授权，允许浏览器返回本机临时回调地址。授权过期后可在插件设置中重新授权。

## 数据和权限

插件向云端发送问题、数据源标识和分析指令，追问时还会发送会话标识。客户端按消息读取结果并加载图表。登录凭据保存在当前系统用户的本地文件中，同一用户的多个配置和兼容插件可共用登录。请在可信设备上使用，不要把凭据或私密账户信息粘贴到聊天或问题反馈中。

[从源码构建](https://github.com/data-ai-platform/dsh-ai-crypto-analysis#build-from-source) · [反馈问题](https://github.com/data-ai-platform/dsh-ai-crypto-analysis/issues)
