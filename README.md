# catguard-bot

原创 Telegram 群管机器人，命令全部自创，不抄袭任何现有机器人。公开可用：把机器人拉进你的群，给管理员权限即可；也可以自己部署一份。

## 命令

群友：
- `/miao` 命令表
- `/sign` 每日签到攒猫条积分
- `/rank` 猫条排行榜
- `/rules` 看群规
- `/ask 关键词` 客服问答
- `/pool` `/us` `/fresh` 节点池查询（仅 pool-filter 监测群专属，其他群会提示到监测群使用）

管理员（回复目标消息使用）：
- `/quiet 1h` 禁言（支持 10m/1h/1d）
- `/unquiet` 解禁
- `/out` 踢出
- `/warn` 警告，满 3 次踢出封禁
- `/setwelcome 内容` / `/setrules 内容`
- `/toggle captcha|antiflood|antiad` 开关功能
- `/draw` 从签到群友里抽奖
- `/stats` 群统计

自动功能：
- 入群欢迎 + 数学题按钮验证（5 分钟不答保持禁言）
- 广告拦截：448 个广告词词库 + 链接/联系方式/手机号特征判定，删消息+警告，满 3 次踢
- 防刷屏：10 秒超过 6 条禁言 10 分钟
- 每群独立配置（欢迎语/群规/开关/警告记录）

## 部署

环境变量：
- `BOT_TOKEN` 机器人 token（BotFather 创建，填在托管平台环境变量里，不要写进代码）
- `HOME_CHAT_ID` 节点池命令专属群的 chat id（可选）

核心逻辑在 `bot.js`，与托管平台解耦，多平台入口任选：
- Netlify：`netlify/functions/webhook.js`
- Vercel：`api/webhook.js`
- Deno / Telegram Serverless 形态：`main.js`
- FadeHost 等常驻托管：`poll.js` 长轮询（`npm start`），不需要公网地址
- Render / Railway / 自有服务器 webhook：`server.js`（`npm run webhook`）

部署后把 webhook 指到你的地址即可。存储目前为内存版，Serverless 上线时换 SQLite 适配层。

## 隐私

机器人只处理所在群的消息做群管判定，不收集群外信息。广告判定在服务端完成，命中词会提示在群里。

## 许可

MIT
