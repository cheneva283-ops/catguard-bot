// 轮询入口（FadeHost 等常驻托管）：长轮询 getUpdates，不需要公网地址
const { handleUpdate } = require("./bot.js");
const token = process.env.BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN;
if (!token) { console.error("BOT_TOKEN not set"); process.exit(1); }
let offset = 0;
async function loop() {
  for (;;) {
    try {
      const r = await fetch(`https://api.telegram.org/bot${token}/getUpdates?timeout=30&offset=${offset}&allowed_updates=["message","callback_query","chat_member"]`);
      const j = await r.json();
      if (j.ok) for (const u of j.result) { offset = u.update_id + 1; handleUpdate(token, u).catch(e => console.error(e)); }
      else { console.error("getUpdates", j.description); await new Promise(s => setTimeout(s, 5000)); }
    } catch (e) { console.error(e); await new Promise(s => setTimeout(s, 5000)); }
  }
}
console.log("catguard-bot polling...");
loop();
