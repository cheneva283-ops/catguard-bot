// Vercel 入口
const { handleUpdate } = require("../bot.js");
module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(200).send("catguard-bot ok");
  try { await handleUpdate(process.env.BOT_TOKEN, req.body || {}); } catch (e) { console.error(e); }
  res.status(200).send("ok");
};
