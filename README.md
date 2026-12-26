# catguard-bot

原创 Telegram 群管机器人，命令全部自创，不抄袭任何现有机器人。**公开免费，任何人都能用**：把 @cat_group_guard_bot 拉进你的群，给管理员权限即可；也可以自己部署一份（MIT 许可）。

## 拉进群使用

1. 群里添加成员，搜索 `@cat_group_guard_bot`
2. 设为管理员，勾选删除消息、封禁用户、置顶消息权限
3. 在 BotFather 关闭隐私模式（Group Privacy → Turn off），否则读不到普通消息、无法拦截广告
4. 发 `/miao` 打开菜单，按钮点一下直接触发，也支持打命令

## 功能

- 入群欢迎（支持 {name} {group} {rules} 变量）+ 算术按钮验证
- 广告/骂人拦截：648 词词库 + 链接/联系方式判定，删消息、扣猫条积分、阶梯处罚（警告→禁言→踢出封禁）
- 防刷屏、重复消息拦截、转发广告拦截、链接锁定、新人限制（入群 24h 内不能发链接/媒体）
- 签到猫条积分、连签奖励、排行榜、送猫条、抽奖到账
- 关键词自动回复（/filter）、笔记（#名字）、定时消息（/daily）
- 举报（/report）、管理员日志（/log）、群统计（/stats）
- 匿名管理员识别：群主匿名也能用管理员命令
- 每群独立配置，数据文件持久化，重启不丢
- 节点池查询 /pool /us /fresh（可选专属群，见 HOME_CHAT_ID）

## 命令

群友：`/miao` 菜单、`/sign` 签到、`/me` 我的猫条、`/rank` 排行榜、`/top` 连签榜、`/gift` 送猫条（回复对方）、`/rules` 群规、`/ask` 问答、`/mywarns` 我的警告、`/report` 举报（回复消息）、`/dice` `/coin` `/afk`

管理员（回复目标消息）：`/quiet` 禁言、`/unquiet` 解禁、`/out` 踢出、`/ban` `/unban`、`/warn` `/unwarn`、`/pin` `/unpin`、`/purge` 清屏、`/slowmode` 慢速模式、`/setwelcome` `/setrules`、`/toggle` 开关、`/filter` `/note`、`/daily` 定时消息、`/newbie` 新人限制、`/log` 日志、`/stats` 统计、`/draw` 抽奖

## 自部署

环境变量：
- `BOT_TOKEN` 机器人 token（BotFather 创建，填在托管平台环境变量里，不要写进代码）
- `HOME_CHAT_ID` 节点池命令专属群 chat id（可选，不设则所有群可用）
- `DATA_FILE` 数据文件路径（可选，默认 ./catguard-data.json）

核心逻辑在 `bot.js`，多平台入口任选：
- 常驻轮询（FadeHost/自有服务器）：`poll.js`，`npm start`
- Netlify：`netlify/functions/webhook.js`
- Vercel：`api/webhook.js`
- Deno / Telegram Serverless 形态：`main.js`
- Render/Railway/自有服务器 webhook：`server.js`

## 许可

MIT

## 请作者喝杯奶茶

如果这个项目帮到了你，欢迎打赏支持作者继续维护：

USDT (TRC20): TQeLTmvy2UdTZgmjM48YZR9ZvXontHFJhS
