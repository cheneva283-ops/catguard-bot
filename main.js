// Deno / 通用 fetch 入口（Telegram Serverless 形态接近此入口）
import { handleUpdate } from "./bot.js";
export default {
  async fetch(request, env) {
    if (request.method !== "POST") return new Response("catguard-bot ok");
    try { await handleUpdate(env?.BOT_TOKEN || Deno.env.get("BOT_TOKEN"), await request.json()); }
    catch (e) { console.error(e); }
    return new Response("ok");
  },
};
