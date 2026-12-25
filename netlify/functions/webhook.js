// Netlify 入口（临时托管用；Serverless 开通后换官方入口，核心 bot.js 不变）
const { handleUpdate } = require("../../bot.js");
exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return { statusCode: 200, body: "miao-group-bot ok" };
  try { await handleUpdate(process.env.BOT_TOKEN, JSON.parse(event.body || "{}")); }
  catch (e) { console.error(e); }
  return { statusCode: 200, body: "ok" };
};
