// 轮询入口（FadeHost 等常驻托管）：长轮询 getUpdates，不需要公网地址
const { handleUpdate, checkDaily } = require("./bot.js");
const token = process.env.BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN;
if (!token) { console.error("BOT_TOKEN not set"); process.exit(1); }
let offset = 0;
async function loop() {
  for (;;) {
    try {
      const r = await fetch(`https://api.telegram.org/bot${token}/getUpdates?timeout=30&offset=${offset}&allowed_updates=["message","callback_query","chat_member","chat_join_request"]`);
      const j = await r.json();
      if (j.ok) for (const u of j.result) { offset = u.update_id + 1; handleUpdate(token, u).catch(e => console.error(e)); }
      else { console.error("getUpdates", j.description); await new Promise(s => setTimeout(s, 5000)); }
    } catch (e) { console.error(e); await new Promise(s => setTimeout(s, 5000)); }
  }
}
fetch(`https://api.telegram.org/bot${token}/setMyCommands`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({commands:[
 {command:"miao",description:"菜单"},{command:"sign",description:"每日签到攒猫条"},{command:"rank",description:"猫条排行榜"},
 {command:"rules",description:"看群规"},{command:"ask",description:"客服问答"},{command:"pool",description:"节点池概况（监测群）"},
 {command:"us",description:"美国节点（监测群）"},{command:"fresh",description:"池子新鲜度（监测群）"},
 {command:"draw",description:"抽奖（管理员）"},{command:"stats",description:"群统计（管理员）"},
 {command:"quiet",description:"禁言（管理员）"},{command:"unquiet",description:"解禁（管理员）"},
 {command:"out",description:"踢出（管理员）"},{command:"warn",description:"警告（管理员）"},
 {command:"toggle",description:"开关功能（管理员）"},{command:"me",description:"我的猫条"},{command:"settings",description:"群设置"},{command:"filters",description:"关键词列表"},{command:"notes",description:"笔记列表"},{command:"id",description:"查ID"},{command:"guess",description:"猜数字"},{command:"idiom",description:"成语接龙"},{command:"rps",description:"猜拳"},{command:"redpacket",description:"抢红包猫条"},{command:"fortune",description:"抽签运势"},{command:"cure",description:"专治焦虑（回复患者）"},{command:"dice",description:"掷骰子"},{command:"coin",description:"抛硬币"},{command:"afk",description:"暂时离开"},{command:"help",description:"帮助菜单"},{command:"report",description:"举报（回复消息）"},{command:"log",description:"管理员日志"},{command:"daily",description:"每日定时消息（管理员）"},{command:"newbie",description:"新人限制（管理员）"},{command:"gift",description:"送猫条（回复对方）"},{command:"mywarns",description:"我的警告"},{command:"top",description:"连签榜"},{command:"purge",description:"清屏（管理员）"},{command:"slowmode",description:"慢速模式（管理员）"},{command:"groups",description:"监控的群列表"},{command:"unlock",description:"解除全员禁言（管理员）"},{command:"blockword",description:"黑名单词（管理员）"},{command:"export",description:"导出群配置（管理员）"},{command:"panel",description:"私聊管群面板"},{command:"join",description:"申请入群问卷"},{command:"ban",description:"封禁（管理员）"},{command:"unban",description:"解封（管理员）"},{command:"pin",description:"置顶（管理员）"},{command:"unpin",description:"取消置顶（管理员）"},{command:"filter",description:"加关键词回复（管理员）"},{command:"delfilter",description:"删关键词（管理员）"},{command:"note",description:"加笔记（管理员）"},{command:"setwelcome",description:"设欢迎语（管理员）"},{command:"setrules",description:"设群规（管理员）"},{command:"unwarn",description:"撤销警告（管理员）"},{command:"start",description:"开始"},{command:"resetwarns",description:"重置违规数（管理员）"},{command:"approveappeal",description:"通过申诉解封（管理员）"},{command:"unmute",description:"自助解除禁言（私聊）"},{command:"pinhelp",description:"发使用说明并置顶（管理员）"}]})}).catch(()=>{});
setInterval(() => checkDaily(token).catch(() => {}), 60000);
console.log("catguard-bot polling...");
loop();
