// Render / Railway / 自有服务器入口（Node http）
const http = require("http");
const { handleUpdate } = require("./bot.js");
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  if (req.method !== "POST") { res.end("catguard-bot ok"); return; }
  let body = "";
  req.on("data", c => body += c);
  req.on("end", async () => {
    try { await handleUpdate(process.env.BOT_TOKEN, JSON.parse(body || "{}")); } catch (e) { console.error(e); }
    res.end("ok");
  });
}).listen(port, () => console.log("catguard-bot on", port));
