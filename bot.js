// catguard-bot —— 原创群管机器人核心
// 命令全部自创：/miao /pool /us /fresh /sign /rank /ask /rules /draw
// 管理员：/quiet /unquiet /out /warn /setwelcome /setrules /toggle /stats
// 节点池命令只在 HOME_CHAT_ID 群生效，其他群提示到监测群使用。
"use strict";

const HOME_CHAT_ID = process.env.HOME_CHAT_ID || ""; // 咱们自己的群 id
const HOME_GROUP_LINK = "https://t.me/pool_filter_watch";
const POOL_URL = "https://cheneva283-ops.github.io/pool-filter/data.json";
const OVPN_URL = "https://cheneva283-ops.github.io/pool-filter/ovpn/ovpn-stats.json";

// ---------- 广告词库（原创整理，持续扩充） ----------
const AD_WORDS = [
  // 赚钱/兼职类
  "日赚","月赚","躺赚","稳赚","包赚","赚钱项目","副业赚钱","兼职赚钱","刷单","刷信誉","刷销量",
  "代刷","点赞赚钱","做任务赚钱","手机赚钱","在家赚钱","宝妈兼职","学生兼职","日结工资","日结兼职",
  "高薪兼职","无押金兼职","先交押金","交押金","入会费","代理费","加盟费","招商加盟","诚招代理",
  "招代理","一级代理","总代理","微商代理","一件代发","无货源","抖音带货","直播带货培训","电商培训",
  "跨境电商培训","亚马逊培训","独立站培训","开店培训","引流培训","涨粉培训","流量变现","私域变现",
  "知识付费代理","卖课代理","课程分销","分销返佣","推广返佣","拉人头","发展下线","团队计酬","多级分销",
  "传销","资金盘","互助盘","拆分盘","原始股","股权众筹","虚拟货币投资","数字货币投资","炒币带单",
  "合约带单","期货带单","股票带单","老师带单","跟单赚钱","量化交易机器人","搬砖套利","挖矿收益",
  "云挖矿","矿机托管","质押挖矿","流动性挖矿","空投领取","撸空投","薅羊毛群","羊毛线报","内部线报",
  "一手货源","厂家直销","清仓甩卖","特价清仓","限时秒杀","免费领取","免费送","0元购","一元购",
  "拼单赚钱","团购代理","社区团购招募","团长招募","宝妈团长","小区团长",
  // 博彩/灰产类
  "博彩","赌场","赌博","下注","押注","彩票预测","时时彩","北京赛车","幸运飞艇","六合彩","澳门赌场",
  "真人娱乐","电子游艺","捕鱼游戏赚钱","棋牌赚钱","斗地主赚钱","麻将赚钱","德州扑克赚钱","百家乐",
  "体育投注","足球投注","篮球投注","电竞投注","赔率","盘口","出千","作弊器","外挂出售","游戏外挂",
  "透视挂","自瞄挂","锁头挂","刷钻石","刷金币","代充游戏币","低价充值","话费慢充","电费慢充",
  "油卡慢充","信用卡套现","花呗套现","白条套现","借呗套现","贷款中介","无抵押贷款","秒批贷款",
  "黑户贷款","征信修复","征信洗白","养卡提额","信用卡提额","代办信用卡","代办贷款","网贷口子",
  "最新口子","强制下款","不看征信","黑名单贷款","学生贷款","裸贷","校园贷",
  // 账号/数据买卖类
  "卖号","买号","账号出售","出售账号","批发账号","实名账号","老号出售","新号批发","接码","接码平台",
  "验证码接收","短信轰炸","电话轰炸","呼死你","查开房","查定位","查通话记录","查快递信息","个人信息出售",
  "数据出售","精准客户数据","股民数据","业主数据","车主数据","贷款客户数据","企业数据出售","爬虫数据",
  "群发短信","短信群发","邮件群发","微信群发","加粉","涨粉","买粉","刷粉","刷关注","刷播放量",
  "刷点赞","刷评论","刷转发","水军","控评","删帖服务","负面删除","舆情删除","降权服务",
  // 成人/色情引流类
  "约炮","约P","一夜情","同城约","附近的人约","上门服务","特殊服务","莞式服务","成人视频","色情视频",
  "裸聊","视频裸聊","直播裸聊","卖淫","嫖娼","招嫖","小姐上门","外围女","模特上门","学生妹上门",
  "处女出售","原味内衣","丝袜出售","成人用品批发","情趣用品代理","壮阳药","延时药","迷药","听话水",
  "乖乖水","催情药","春药",
  // 医疗/保健品类
  "祖传秘方","包治百病","根治糖尿病","根治高血压","减肥神药","瘦身神器","丰胸产品","增高药","生发神药",
  "白发转黑","祛斑神器","美白针","瘦脸针批发","玻尿酸批发","医美代理","整形分期","代孕","捐卵","卖卵",
  "卖精","代生孩子","试管包成功","包生男孩","转胎药",
  // 证件/代办类
  "办假证","假身份证","假驾驶证","假学历","代考","替考","代写论文","论文代写","代做作业","考试答案",
  "四六级答案","考研答案","公务员考试答案","驾驶证包过","代扣分","驾照销分","车辆年检代办","违章代办",
  "公司注册代办","商标注册代理","专利代理低价","记账报税代理","发票代开","代开发票","虚开发票",
  // 代理/VPN/机场引流类（群里重点拦截）
  "机场推荐","便宜机场","高速机场","稳定机场","机场优惠码","机场折扣","购买机场","机场套餐","节点出售",
  "卖节点","独享节点","专线节点出售","住宅IP出售","家宽IP出售","静态住宅代理出售","动态住宅代理",
  "代理IP出售","socks5出售","ss节点出售","v2ray节点出售","trojan节点出售","订阅出售","卖订阅",
  "翻墙软件出售","梯子出售","卖梯子","科学上网套餐","vpn出售","vpn套餐","付费vpn推荐",
  // 引流话术类
  "加微信","加我微信","微信号是","加QQ","QQ号是","私聊我","私信我","找我领取","点我头像","看我主页",
  "主页有链接","简介有链接","置顶有链接","群公告有","扫码进群","扫码领取","点击链接领取","复制链接打开",
  "复制口令","打开淘宝搜索","复制这段话","长按复制","截图保存","保存图片扫码","二维码在图里",
  "进群领红包","红包群","福利群","内部群","VIP群","会员群","付费群","收费群","进群收费","门槛费",
  "赞助进群","打赏进群","免费进群","拉你进群","邀请进群","群链接","电报群推广","频道推广","互推",
  "广告位出售","广告合作","商务合作请私聊","推广合作","接广告","发广告找我",
  // 金融诈骗类
  "保本保息","年化收益","月收益","固定收益","投资理财高收益","信托产品出售","私募基金出售","原始股出售",
  "上市前股权","区块链项目投资","元宇宙投资","NFT投资","数字藏品投资","盲盒投资","球鞋投资","茅台投资",
  "茶叶投资","普洱茶投资","红酒投资","古董投资","邮票投资","纪念币投资","黄金投资带单","原油投资",
  "外汇带单","外汇EA","自动交易系统","智能交易机器人","跟单系统出售",
  // 其他高频广告词
  "厂家直供","源头工厂","批发价","一件也是批发价","全网最低价","跳楼价","血亏清仓","倒闭清仓",
  "最后一天","仅限今天","错过再等一年","名额有限","先到先得","手慢无","库存告急","即将售罄",
  "官方授权","正品保证","假一赔十","七天无理由","运费险","包邮到家","货到付款","先货后款",
  "支持验货","当面交易","同城面交","全国发货","海外直邮","免税代购","香港代购","日本代购","韩国代购",
  "奢侈品代购","名表回收","黄金回收","手机回收高价","二手手机出售","低价iPhone","苹果手机批发",
  "电脑批发","显卡批发","矿卡出售","二手显卡","游戏账号出售","皮肤出售","点券出售","代练","陪玩接单",
  "上分代练","段位代打","王者代练","吃鸡代练","原神代练","账号托管",
  // 骂人/脏话类
  "傻逼","煞笔","沙比","sb","nmsl","cnm","草泥马","操你妈","日你妈","你妈死了","你妈的","妈的逼",
  "狗东西","狗杂种","畜生","王八蛋","龟儿子","龟孙子","贱人","贱货","婊子","骚货","荡妇","破鞋",
  "脑残","智障","弱智","低能儿","废物","垃圾人","人渣","败类","杂种","野种","私生子","绿茶婊",
  "滚你妈","滚蛋","去死吧","死全家","全家死光","断子绝孙","不得好死","遭天谴","天打雷劈",
  "操蛋","混蛋","王八羔子","兔崽子","小兔崽子","狗娘养的","没爹没妈","有娘生没娘养",
  "fuck you","fuck off","bitch","bastard","asshole","dickhead","motherfucker","shithead",
  "你个傻","大傻子","蠢货","蠢猪","猪脑子","没脑子","脑子有病","神经病","疯子","变态狂",
  "不要脸","厚颜无耻","无耻之徒","下流胚","龌龊","恶心人","死变态","老不死","小杂碎",
  "傻叉","傻缺","二逼","二货","憨批","瓜皮","哈批","批脸","日你先人","日你大爷","操你大爷",
  "你大爷的","他妈的","他娘的","奶奶的","爷爷的","姥姥的","去你妈的","滚你妈的","放你妈的屁",
  "狗日的","狗娘","狗屁","放屁","屁话","胡说八道","满嘴喷粪","喷粪","吃屎","吃屎吧","拉屎",
  "贱骨头","贱皮子","贱样","骚浪贱","白莲花","圣母婊","心机婊","绿茶","渣男","渣女","海王","舔狗",
  "废物点心","窝囊废","怂包","软蛋","孬种","怂货","草包","饭桶","酒囊饭袋","行尸走肉",
  "禽兽","禽兽不如","衣冠禽兽","狼心狗肺","猪狗不如","蛇蝎心肠","丧心病狂","灭绝人性",
  "死不要脸","脸皮真厚","恬不知耻","寡廉鲜耻","卑鄙无耻","下三滥","下九流","流氓","无赖","地痞",
  "滚出去","滚远点","别逼逼","逼逼赖赖","叽叽歪歪","阴阳怪气","冷嘲热讽","含沙射影",
  "nmb","wcnm","qnmd","tmd","mdzz","zz","fw","nt","nc","sjb","bs","sb玩意","狗sb",
  "stupid","idiot","moron","loser","trash","garbage","scumbag","dumbass","jackass","piss off",
  "你算什么东西","你配吗","你也配","什么玩意","什么东西","不是东西","不是人","没人性",
  "尼玛","尼玛的","乐子","乐子人","miss you","missyou","你妈","你爸","你爹","你娘","他妈","卧槽","我操","我靠","靠北","干你","干他","日了","操了","妈的","娘的","爹味","妈宝男","巨婴","杠精","键盘侠","喷子","水军","黑子","脑残粉","无脑黑",
];


// 联系方式/链接特征
const LINK_RE = /(https?:\/\/|www\.|t\.me\/|telegram\.me\/|bit\.ly|tinyurl|[\w-]+\.(com|cn|net|org|io|xyz|top|vip|cc|me|link|site|online|store|shop)\b)/i;
const CONTACT_RE = /(微信|vx|v信|威信|qq|扣扣|企鹅号|电话|手机|whatsapp|line|skype)[:：\s]*[a-zA-Z0-9_-]{5,}/i;
const PHONE_RE = /1[3-9]\d{9}/;

// ---------- 存储（JSON 文件持久化，重启不丢；DATA_FILE 可改路径） ----------
const fs = require("fs");
const DATA_FILE = process.env.DATA_FILE || "./catguard-data.json";
const store = {
  groups: new Map(), points: new Map(), flood: new Map(), pending: new Map(),
  joined: new Map(), // chatId:userId -> 入群时间戳
  recent: new Map(), filterCd: new Map(), // 关键词回复冷却
};
function saveStore() {
  try {
    const data = { groups: {}, points: Object.fromEntries(store.points), joined: Object.fromEntries(store.joined), joinQuiz: store.joinQuiz || {}, joinReject: store.joinReject || {}, joinPassed: store.joinPassed || {}, punishments: store.punishments || {}, appeals: store.appeals || {}, appealPending: store.appealPending || {}, appealCount: store.appealCount || {}, support: store.support || {} };
    for (const [id, c] of store.groups) data.groups[id] = { ...c,
      warns: Object.fromEntries(c.warns), filters: Object.fromEntries(c.filters),
      notes: Object.fromEntries(c.notes), afk: Object.fromEntries(c.afk), log: c.log || [] };
    fs.writeFileSync(DATA_FILE, JSON.stringify(data));
  } catch {}
}
function loadStore() {
  try {
    const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    for (const [k, v] of Object.entries(data.points || {})) store.points.set(k, v);
    for (const [k, v] of Object.entries(data.joined || {})) store.joined.set(k, v);
    store.joinQuiz = data.joinQuiz || {}; store.joinReject = data.joinReject || {}; store.joinPassed = data.joinPassed || {}; store.punishments = data.punishments || {}; store.appeals = data.appeals || {}; store.appealPending = data.appealPending || {}; store.appealCount = data.appealCount || {}; store.support = data.support || {};
    for (const [id, c] of Object.entries(data.groups || {})) {
      store.groups.set(isNaN(+id) ? id : +id, { ...c,
        warns: new Map(Object.entries(c.warns || {}).map(([k, v]) => [+k, v])),
        filters: new Map(Object.entries(c.filters || {})),
        notes: new Map(Object.entries(c.notes || {})),
        afk: new Map(Object.entries(c.afk || {}).map(([k, v]) => [+k, v])) });
    }
  } catch {}
}
loadStore();
setInterval(saveStore, 30000).unref?.();
function groupCfg(chatId) {
  if (!store.groups.has(chatId)) store.groups.set(chatId, {
    welcome: "欢迎 {name} 来到本群喵！先看群规，文明交流，猫猫盯着哦 (｡･ω･｡)",
    rules: "1. 禁止广告引流\n2. 禁止刷屏\n3. 文明交流，不吵架\n4. 管理员有权踢出违规者",
    captcha: true, antiflood: true, antiad: true, warns: new Map(), filters: new Map(), notes: new Map(), lockLinks: false, afk: new Map(), newbieHours: 24, log: [], daily: null, title: "", seen: false, adminChecked: false, antiraid: true, cleanService: false, blockwords: [], joins: [], stats: { msgs: 0, joins: 0, violations: 0 },
  });
  return store.groups.get(chatId);
}

// ---------- Telegram API ----------
async function tg(token, method, payload) {
  const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return r.json().catch(() => ({}));
}
const send = (token, chatId, text, extra = {}) =>
  tg(token, "sendMessage", { chat_id: chatId, text, ...extra });
const del = (token, chatId, msgId) => tg(token, "deleteMessage", { chat_id: chatId, message_id: msgId });

async function isAdmin(token, chatId, userId) {
  const r = await tg(token, "getChatMember", { chat_id: chatId, user_id: userId });
  return r.ok && ["creator", "administrator"].includes(r.result.status);
}
function targetUser(msg) {
  if (msg.reply_to_message) return msg.reply_to_message.from;
  return null;
}
function parseDuration(s) {
  const m = /^(\d+)(m|h|d)$/.exec(s || "");
  if (!m) return 3600;
  return parseInt(m[1]) * ({ m: 60, h: 3600, d: 86400 }[m[2]]);
}

// ---------- 广告判定 ----------
const EXTRA_WORDS = ['你妈', '你妈的', '去你妈', '操你妈', '日你妈', '你妈死了', '你妈炸了', '问候你全家', '他妈的', '妈的', '草泥马', '泥煤', '你妹', '我去年买了个表', '我去年买了个包', '素质三连', 'nmsl', 'nmd', 'tmd', 'cnm', 'cnmd', 'wcnm', 'wdnmd', 'wqnmlgb', 'mlgb', 'nmlgb', 'mmp', 'mdzz', 'fnmdp', 'gnm', 'lzsb', 's13', '2b', 'byd', '滚蛋', '去死', '闭嘴', '关你屁事', '你算老几', '脑残', '贱人', '婊子', '装逼', '屌丝', '白痴', '神经病', '混蛋', '王八蛋', '废物', '笨蛋', '傻瓜', '二货', '你有病', '丢脸', '坑人', '我靠', '我操', '卧槽', '靠'];
AD_WORDS.push(...EXTRA_WORDS.filter(w=>!AD_WORDS.includes(w)));
const AD_EXTRA = ['加微信', '私聊领福利', '代刷', '日赚', '刷单', '博彩', '引流', '加微', '兼职赚钱', '在家赚钱', '月入过万', '日入', '躺赚', '返利', '红包群', '彩票', '赌博', '赌场', '百家乐', '时时彩', '六合彩', ' usdt赚钱', 'usdt理财', '炒币带单', '带单', '跟单', '稳赚', '保本', '高收益', '空投领取', '免费领', '限时优惠', '点击链接', '私聊我', '加我', '联系客服', '代理加盟', '招代理', '一手货源', '批发价', '代购赚钱', '刷信誉', '刷粉丝', '刷播放', '买粉', '涨粉', '解封', '代实名', '卖号', '买号', '接码', '验证码平台', '机场推荐', '付费机场', 'vpn推荐', '梯子推荐', '翻墙软件', '成人视频', '约炮', '裸聊', '色情', '福利姬', '资源群', '看片', 'a片', '黄片', '同城约', '上门服务', '贷款秒批', '无抵押贷款', '信用卡套现', '花呗套现', '代开发票', '办证', '刻章', '假证', '枪支', '毒品', '迷药', '窃听', '定位跟踪', '开房记录', '户籍查询', '身份证查询'];
AD_WORDS.splice(0,0,...AD_EXTRA.filter(w=>!AD_WORDS.includes(w)));
AD_WORDS.splice(0,0,...['手工活赚钱','差评消除','职业背债','背债人','高薪陪聊','陪同充电','氛围棒代理','源头工厂','厂家直发','拿货价','懂的来','垫资刷单','助力任务','关注任务赚钱','点赞赚钱','秒结清','零门槛赚钱','宝妈兼职','学生兼职赚钱','私聊领资料','加群领红包','进群领福利','扫码领','复制链接下载','下载app赚钱','任务返佣','佣金日结','日结兼职','时薪过百','一小时赚','轻松月入','无押金赚钱','包邮手工','串珠赚钱','组装笔赚钱','杀猪盘','网赌平台','充值返利','信誉分不足','数据卡单','解冻提现','内部渠道','内部价','一手资源','独家渠道','名额有限速来','最后名额','手慢无','错过后悔','暴利项目','风口项目','躺平赚钱','睡后收入','被动收入项目','副业赚钱','搞钱项目','赚钱门路','发财机会','投资理财群','股票内幕','期货带单','外汇带单','虚拟币带单','合约带单','挖矿赚钱','云挖矿','质押收益','年化收益','保本保息','稳赚不赔','零风险投资'].filter(w=>!AD_WORDS.includes(w)));
AD_WORDS.push(...['贱母狗','骚浪贱','斯文败类','老不修','老不正经','贼眉鼠眼','垃圾人','矮矬穷','扶弟魔','臭嘴','屎壳郎','不要脸','二百五','去死吧','你有病吧','傻缺','蠢货','猪头','狗东西','畜生','禽兽','人渣','败类','无耻','下贱','贱货','骚货','浪货','破鞋','绿茶婊','白莲花','心机婊','圣母婊','键盘侠','喷子','杠精','阴阳人','太监','阉人','绝户','断子绝孙','死全家','全家死光','祖坟冒烟','棺材板','骨灰盒','灵车','火葬场','太平间','殡仪馆','遗照','墓碑','上坟','烧纸','祭奠','头七','回光返照','病入膏肓','药石无医','无药可救','没救了','烂泥扶不上墙','扶不起的阿斗','朽木不可雕','粪土之墙','一滩烂泥','臭不可闻','恶心至极','令人作呕','不堪入目','惨不忍睹','面目可憎','獐头鼠目','尖嘴猴腮','贼头贼脑','流里流气','吊儿郎当','不三不四','不伦不类','人不人鬼不鬼','人不像人','鬼不像鬼','牛鬼蛇神','妖魔鬼怪','魑魅魍魉'].filter(w=>!AD_WORDS.includes(w)));
const PROFANITY_START = AD_WORDS.indexOf("傻逼");
function adScore(text) {
  let score = 0; const hits = [];
  const raw = (text || "").replace(/[\u{1F1E6}-\u{1F1FF}]/gu, c => String.fromCharCode(97 + c.codePointAt(0) - 0x1F1E6))
    .replace(/[\u{1F130}-\u{1F149}\u{1F150}-\u{1F159}\u{1F160}-\u{1F169}]/gu, c => String.fromCharCode(97 + ((c.codePointAt(0) - 0x1F130) % 26)));
  const t = raw.toLowerCase().normalize("NFKC")
    .replace(/[\u200B-\u200D\uFEFF\u2060]/g, "")
    .replace(/[\s\p{Extended_Pictographic}\uFE0F\u20E3·•・._\-*#@!！?？,，、:：;；|/\\()（）【】\[\]{}<>《》"'`~～]/gu, "");
  AD_WORDS.forEach((w, i) => { if (t.includes(w.toLowerCase())) { score += i >= PROFANITY_START ? 4 : 2; hits.push(w); } });
  if (LINK_RE.test(text)) score += 2;
  if (CONTACT_RE.test(text)) score += 3;
  if (PHONE_RE.test(text)) score += 3;
  const emojiCount = ((text || "").match(/\p{Extended_Pictographic}/gu) || []).length;
  if (emojiCount >= 8) score += 2;
  return { score, hits };
}

// ---------- 节点池命令（专属群） ----------
async function poolText(kind) {
  try {
    const [a, b] = await Promise.all([
      fetch(POOL_URL).then(r => r.json()),
      fetch(OVPN_URL).then(r => r.json()).catch(() => null),
    ]);
    const s = a.stats || a;
    const ageMin = Math.round((Date.now() - new Date(a.generated_at.replace(" UTC", "Z").replace(" ", "T")).getTime()) / 60000);
    const usNodes = (a.nodes || []).filter(n => n.country === "US" && n.residential);
    if (kind === "us") {
      return usNodes.length > 0
        ? `美国住宅现在有 ${usNodes.length} 个（${usNodes.map(n => n.city || "US").join("、")}），刷新订阅就能用喵。`
        : "美国住宅现在是 0，志愿者太少，等下一轮刷新再看，先用日韩住宅顶一下。";
    }
    if (kind === "fresh") return `节点池 ${ageMin} 分钟前刷新的。`;
    let out = `节点池状态（${ageMin} 分钟前刷新）\nSSTP：成功 ${s.success ?? "?"}，住宅估计 ${s.residential_est ?? "?"}，美国住宅 ${usNodes.length}，导出 ${s.exported_nodes ?? "?"} 行`;
    if (b) out += `\nOpenVPN：存活 ${b.live}，住宅估计 ${b.residential_est}，导出 ${b.exported} 个`;
    out += `\n状态页：https://cheneva283-ops.github.io/pool-filter/`;
    return out;
  } catch { return "池子数据暂时拉不到，过会儿再试。状态页：https://cheneva283-ops.github.io/pool-filter/"; }
}

// ---------- 客服问答 ----------
const FAQ = [
  [/怎么用|如何使用|使用方法|教程/, "看群规 /rules，或点 /miao 打开菜单。管理员可设关键词回复 /filter。"],
  [/收费|多少钱|价格|免费吗/, "catguard 完全免费开源：https://github.com/cheneva283-ops/catguard-bot"],
  [/节点|代理|机场|vpn/i, "节点池查询用 /pool /us（部分群专属）。pool-filter 项目：https://github.com/cheneva283-ops/pool-filter"],
];


// ---------- 菜单（Rose 式按钮） ----------
const MENU = {
  main: ["我是 catguard 猫猫守卫喵，点按钮直接用：", [
    [{text:"签到",callback_data:"act:sign"},{text:"我的猫条",callback_data:"act:me"},{text:"排行榜",callback_data:"act:rank"}],
    [{text:"群规",callback_data:"act:rules"},{text:"节点池",callback_data:"act:pool"},{text:"美国节点",callback_data:"act:us"}],
    [{text:"群设置",callback_data:"act:settings"},{text:"关键词",callback_data:"act:filters"},{text:"笔记",callback_data:"act:notes"}],
    [{text:"管理员命令",callback_data:"menu:admin"},{text:"防护说明",callback_data:"menu:guard"},{text:"仓库",url:"https://github.com/cheneva283-ops/catguard-bot"},{text:"客服机器人",url:"https://t.me/catguard_support_bot"}],
    [{text:"请作者喝杯奶茶",callback_data:"menu:donate"}]]],
  sign: ["签到积分喵：\n/sign 每日签到（连签有奖励）\n/me 我的猫条\n/rank 排行榜\n/draw 抽奖（管理员）", [[{text:"返回",callback_data:"menu:main"}]]],
  rules: ["群规欢迎喵：\n/rules 看群规\n/setwelcome 欢迎词（管理员，{name} 代替名字）\n/setrules 群规（管理员）\n新人入群自动欢迎 + 算术验证", [[{text:"返回",callback_data:"menu:main"}]]],
  ask: ["客服问答喵：\n/ask 关键词\n/filter 关键词 回复（管理员，自动回复）\n/filters 列表 /delfilter 删除\n/note 名字 内容（管理员）发 #名字 查看\n/notes 笔记列表", [[{text:"返回",callback_data:"menu:main"}]]],
  admin: ["管理员命令（回复目标消息）喵：\n/quiet 禁言 /unquiet 解禁 /out 踢出\n/ban 封禁 /unban 解封 /warn 警告 /unwarn 清警告\n/pin 置顶 /unpin 取消 /toggle 开关（含 lockLinks 链接锁定）\n/settings 群设置 /stats 统计\n娱乐：/dice 掷骰 /coin 硬币 /afk 离开", [[{text:"返回",callback_data:"menu:main"}]]],
  guard: ["防护喵：\n/toggle captcha|antiflood|antiad 开关功能（管理员）\n广告+骂人词库 869 词 + 链接/联系方式检测，命中删消息警告\n刷屏 10 秒 6 条禁言 10 分钟", [[{text:"返回",callback_data:"menu:main"}]]],
  donate: ["请作者喝杯奶茶喵，如果猫猫帮到了你，欢迎打赏支持继续维护：\nUSDT (TRC20): TQeLTmvy2UdTZgmjM48YZR9ZvXontHFJhS", [[{text:"返回",callback_data:"menu:main"}]]],
  pool: ["节点池命令仅 pool-filter 监测群可用喵：\n/pool 池子概况\n/us 美国节点\n/fresh 池子新鲜度\n监测群：https://t.me/pool_filter_watch", [[{text:"返回",callback_data:"menu:main"}]]],
};
async function sendMenu(token, chatId, key) {
  const [text, kb] = MENU[key] || MENU.main;
  await send(token, chatId, text, { reply_markup: { inline_keyboard: kb } });
}

// ---------- 主处理 ----------
async function handleUpdate(token, update) {
  if (update.chat_join_request) {
    const jr = update.chat_join_request;
    const cfg = groupCfg(jr.chat.id);
    cfg.title = jr.chat.title || cfg.title; cfg.seen = true;
    store.joinQuiz = store.joinQuiz || {}; store.joinReject = store.joinReject || {}; store.joinPassed = store.joinPassed || {};
    if (store.joinPassed[`${jr.chat.id}:${jr.from.id}`]) {
      delete store.joinPassed[`${jr.chat.id}:${jr.from.id}`]; saveStore();
      await tg(token, "approveChatJoinRequest", { chat_id: jr.chat.id, user_id: jr.from.id });
      await send(token, jr.from.id, "问卷已通过喵，欢迎入群！");
      return;
    }
    const lastRej = store.joinReject[`${jr.chat.id}:${jr.from.id}`] || 0;
    if (Date.now() - lastRej < 14 * 86400000) {
      const days = Math.ceil((14 * 86400000 - (Date.now() - lastRej)) / 86400000);
      await tg(token, "declineChatJoinRequest", { chat_id: jr.chat.id, user_id: jr.from.id });
      await send(token, jr.from.id, `还要等 ${days} 天才能再申请喵，猫猫记着呢，到时候再来哦。`);
      return;
    }
    store.joinQuiz[jr.from.id] = { chatId: jr.chat.id, step: 0, answers: [] };
    saveStore();
    await send(token, jr.from.id, `你申请加入「${jr.chat.title}」喵，先回答问卷：\n1. 你进群是来做什么的？（一句话）`);
    return;
  }
  // 入群验证按钮回调
  if (update.callback_query) {
    const cq = update.callback_query;
    const [tag, chatId, userId, val] = (cq.data || "").split(":");
    if (tag === "act") {
      await tg(token, "answerCallbackQuery", { callback_query_id: cq.id });
      await handleUpdate(token, { message: { chat: cq.message.chat, from: cq.from, text: "/" + chatId } });
      return;
    }
    if (tag === "panel") {
      const gid = chatId; const c2 = groupCfg(gid);
      const adm = await isAdmin(token, gid, cq.from.id);
      if (!adm) { await tg(token, "answerCallbackQuery", { callback_query_id: cq.id, text: "你不是这个群管理员喵", show_alert: true }); return; }
      const kb = [
        [{text:`入群验证 ${c2.captcha?"✅开":"❌关"}`,callback_data:`tog2:${gid}:captcha`},{text:`防刷屏 ${c2.antiflood?"✅开":"❌关"}`,callback_data:`tog2:${gid}:antiflood`}],
        [{text:`广告拦截 ${c2.antiad?"✅开":"❌关"}`,callback_data:`tog2:${gid}:antiad`},{text:`链接锁定 ${c2.lockLinks?"✅开":"❌关"}`,callback_data:`tog2:${gid}:lockLinks`}],
        [{text:`防爆破 ${c2.antiraid?"✅开":"❌关"}`,callback_data:`tog2:${gid}:antiraid`},{text:`清理服务消息 ${c2.cleanService?"✅开":"❌关"}`,callback_data:`tog2:${gid}:cleanService`}],
      ];
      await tg(token, "editMessageText", { chat_id: cq.message.chat.id, message_id: cq.message.message_id,
        text: `${c2.title || gid} 设置面板喵，点按钮开关：`, reply_markup: { inline_keyboard: kb } });
      return;
    }
    if (tag === "tog2") {
      const gid = chatId; const key = userId; const c2 = groupCfg(gid);
      const adm = await isAdmin(token, gid, cq.from.id);
      if (!adm) { await tg(token, "answerCallbackQuery", { callback_query_id: cq.id, text: "你不是这个群管理员喵", show_alert: true }); return; }
      c2[key] = !c2[key]; saveStore();
      await tg(token, "answerCallbackQuery", { callback_query_id: cq.id, text: c2[key] ? "已开启" : "已关闭" });
      const kb = [
        [{text:`入群验证 ${c2.captcha?"✅开":"❌关"}`,callback_data:`tog2:${gid}:captcha`},{text:`防刷屏 ${c2.antiflood?"✅开":"❌关"}`,callback_data:`tog2:${gid}:antiflood`}],
        [{text:`广告拦截 ${c2.antiad?"✅开":"❌关"}`,callback_data:`tog2:${gid}:antiad`},{text:`链接锁定 ${c2.lockLinks?"✅开":"❌关"}`,callback_data:`tog2:${gid}:lockLinks`}],
        [{text:`防爆破 ${c2.antiraid?"✅开":"❌关"}`,callback_data:`tog2:${gid}:antiraid`},{text:`清理服务消息 ${c2.cleanService?"✅开":"❌关"}`,callback_data:`tog2:${gid}:cleanService`}],
      ];
      await tg(token, "editMessageReplyMarkup", { chat_id: cq.message.chat.id, message_id: cq.message.message_id, reply_markup: { inline_keyboard: kb } });
      return;
    }
    if (tag === "joinq") {
      const gid = chatId;
      store.joinReject = store.joinReject || {};
      const lastRej = store.joinReject[`${gid}:${cq.from.id}`] || 0;
      if (Date.now() - lastRej < 14 * 86400000) {
        const days = Math.ceil((14 * 86400000 - (Date.now() - lastRej)) / 86400000);
        await tg(token, "answerCallbackQuery", { callback_query_id: cq.id, text: `还要等 ${days} 天才能再申请喵`, show_alert: true }); return;
      }
      store.joinQuiz = store.joinQuiz || {};
      store.joinQuiz[cq.from.id] = { chatId: gid, step: 0, answers: [], viaJoin: true };
      saveStore();
      await tg(token, "answerCallbackQuery", { callback_query_id: cq.id });
      await send(token, cq.message.chat.id, "申请入群问卷喵：\n1. 你进群是来做什么的？（一句话）");
      return;
    }
    if (tag === "forgive" || tag === "kicknow") {
      const gid = chatId, uid = userId;
      if (!(await isAdmin(token, gid, cq.from.id))) { await tg(token, "answerCallbackQuery", { callback_query_id: cq.id, text: "？，这不是你能点的，再点我咬死你", show_alert: true }); return; }
      if (tag === "forgive") {
        await tg(token, "unbanChatMember", { chat_id: gid, user_id: uid, only_if_banned: true });
        await tg(token, "restrictChatMember", { chat_id: gid, user_id: uid, permissions: { can_send_messages: true, can_send_photos: true, can_send_videos: true, can_send_other_messages: true, can_add_web_page_previews: true } });
        await tg(token, "answerCallbackQuery", { callback_query_id: cq.id, text: "已放过喵" });
        await send(token, gid, `群主放过 ID ${uid} 喵，下不为例。`);
      } else {
        await tg(token, "banChatMember", { chat_id: gid, user_id: uid });
        await tg(token, "answerCallbackQuery", { callback_query_id: cq.id, text: "已踢出喵" });
        await send(token, gid, `已踢出 ID ${uid} 喵。`);
      }
      return;
    }
    if (tag === "dose" || tag === "discharge") {
      const gid = chatId, uid = userId;
      if (String(cq.from.id) === uid && tag === "dose") { await tg(token, "answerCallbackQuery", { callback_query_id: cq.id, text: "自己不能给自己加药喵", show_alert: true }); return; }
      if (tag === "dose") {
        if (await isAdmin(token, gid, uid)) { await tg(token, "answerCallbackQuery", { callback_query_id: cq.id, text: "管理员免疫喵", show_alert: true }); return; }
        await tg(token, "restrictChatMember", { chat_id: gid, user_id: uid, until_date: Math.floor(Date.now()/1000)+300, permissions: { can_send_messages: false } });
        await tg(token, "answerCallbackQuery", { callback_query_id: cq.id, text: "加大药量 +5 分钟喵" });
        await send(token, gid, `💉 ${cq.from.first_name} 给患者 ID ${uid} 加大药量，疗程 +5 分钟喵。`);
      } else {
        if (!(await isAdmin(token, gid, cq.from.id))) { await tg(token, "answerCallbackQuery", { callback_query_id: cq.id, text: "出院要管理员批准喵", show_alert: true }); return; }
        await tg(token, "restrictChatMember", { chat_id: gid, user_id: uid, permissions: { can_send_messages: true, can_send_photos: true, can_send_videos: true, can_send_other_messages: true, can_add_web_page_previews: true } });
        await tg(token, "answerCallbackQuery", { callback_query_id: cq.id, text: "已出院喵" });
        await send(token, gid, `🏠 患者 ID ${uid} 已出院喵，记得按时吃药。`);
      }
      return;
    }
    if (tag === "grab") {
      const gid = chatId;
      store.grabs = store.grabs || {};
      const g = store.grabs[gid];
      if (!g || g.left <= 0) { await tg(token, "answerCallbackQuery", { callback_query_id: cq.id, text: "抢完啦喵", show_alert: true }); return; }
      if (g.got.includes(cq.from.id)) { await tg(token, "answerCallbackQuery", { callback_query_id: cq.id, text: "你抢过啦喵", show_alert: true }); return; }
      const amt = g.left === 1 ? g.pool : Math.max(1, Math.floor(Math.random() * (g.pool / g.left * 2)));
      g.pool -= amt; g.left--; g.got.push(cq.from.id);
      const key = `${gid}:${cq.from.id}`;
      const rec = store.points.get(key) || { name: cq.from.first_name, points: 0, lastSign: "" };
      rec.points += amt; rec.name = cq.from.first_name; store.points.set(key, rec); saveStore();
      await tg(token, "answerCallbackQuery", { callback_query_id: cq.id, text: `抢到 ${amt} 猫条喵！` });
      await send(token, gid, `🧧 ${cq.from.first_name} 抢到 ${amt} 猫条喵！还剩 ${g.left} 份。`);
      return;
    }
    if (tag === "tog") {
      const cfg2 = groupCfg(cq.message.chat.id);
      const isGrp = ["group","supergroup"].includes(cq.message.chat.type);
      const adm = !isGrp || await isAdmin(token, cq.message.chat.id, cq.from.id);
      if (!adm) { await tg(token, "answerCallbackQuery", { callback_query_id: cq.id, text: "只有管理员能改喵", show_alert: true }); return; }
      cfg2[chatId] = !cfg2[chatId]; saveStore();
      await tg(token, "answerCallbackQuery", { callback_query_id: cq.id, text: cfg2[chatId] ? "已开启" : "已关闭" });
      const kb = [
        [{text:`入群验证 ${cfg2.captcha?"✅开":"❌关"}`,callback_data:"tog:captcha"},{text:`防刷屏 ${cfg2.antiflood?"✅开":"❌关"}`,callback_data:"tog:antiflood"}],
        [{text:`广告拦截 ${cfg2.antiad?"✅开":"❌关"}`,callback_data:"tog:antiad"},{text:`链接锁定 ${cfg2.lockLinks?"✅开":"❌关"}`,callback_data:"tog:lockLinks"}],
        [{text:"关键词列表",callback_data:"act:filters"},{text:"笔记列表",callback_data:"act:notes"}],
      ];
      await tg(token, "editMessageReplyMarkup", { chat_id: cq.message.chat.id, message_id: cq.message.message_id, reply_markup: { inline_keyboard: kb } });
      return;
    }
    if (tag === "menu") {
      await tg(token, "answerCallbackQuery", { callback_query_id: cq.id });
      const [text, kb] = MENU[chatId] || MENU.main;
      await tg(token, "editMessageText", { chat_id: cq.message.chat.id, message_id: cq.message.message_id, text,
        reply_markup: { inline_keyboard: kb } });
      return;
    }
    if (tag === "cap" && String(cq.from.id) !== userId) {
      await tg(token, "answerCallbackQuery", { callback_query_id: cq.id, text: "？，这不是你的验证链接，再点我咬死你", show_alert: true });
      return;
    }
    if (tag === "cap" && String(cq.from.id) === userId) {
      const key = `${chatId}:${userId}`;
      const p = store.pending.get(key);
      if (p && String(p.answer) === val) {
        store.pending.delete(key);
        await tg(token, "restrictChatMember", { chat_id: chatId, user_id: userId,
          permissions: { can_send_messages: true, can_send_photos: true, can_send_videos: true, can_send_documents: true, can_send_other_messages: true, can_add_web_page_previews: true } });
        await tg(token, "answerCallbackQuery", { callback_query_id: cq.id, text: "验证通过，欢迎！" });
        await send(token, chatId, `欢迎 ${cq.from.first_name} 通过验证喵！猫猫放行啦 (≧▽≦)`);
      } else {
        await tg(token, "answerCallbackQuery", { callback_query_id: cq.id, text: "答错啦，再想想喵", show_alert: true });
      }
    }
    return;
  }

  const msg = update.message || update.edited_message;
  if (!msg || !msg.chat) return;
  const chatId = msg.chat.id, user = msg.from || {};
  const isGroup = ["group", "supergroup"].includes(msg.chat.type);
  const cfg = groupCfg(chatId);
  const text = (msg.text || msg.caption || "").trim();
  if (!isGroup && text === "转人工") {
    store.support = store.support || {};
    store.support[user.id] = { name: user.first_name, time: Date.now() };
    saveStore();
    await send(token, chatId, "已转人工喵，主人看到会回复你，请稍等。");
    await send(token, process.env.OWNER_ID || "8954094578", `客服转人工：${user.first_name}（ID ${user.id}）
回复这条消息即可转告对方。`);
    return;
  }
  if (!isGroup && String(user.id) === String(process.env.OWNER_ID || "8954094578") && msg.reply_to_message) {
    const m = (msg.reply_to_message.text || "").match(/ID (\d+)/);
    if (m) { await send(token, m[1], `主人回复：${text}`); await send(token, chatId, "已转告喵。"); return; }
  }
  if (!isGroup && store.appeals && store.appeals[user.id] && text && !text.startsWith("/")) {
    const ap = store.appeals[user.id];
    if (adScore(text).score >= 2 || /https?:\/\/|t\.me\//i.test(text)) {
      delete store.appeals[user.id];
      store.appealPending = store.appealPending || {}; store.appealPending[`${ap.gid}:${user.id}`] = { name: user.first_name, reason: "申诉中发广告", time: Date.now() };
      saveStore();
      await send(token, chatId, "申诉里发广告喵，直接转人工，解封无望了。");
      await send(token, ap.gid, `申诉中发广告：${user.first_name}（ID ${user.id}），已转人工。`);
      return;
    }
    ap.answers.push(text.trim());
    if (ap.step === 0) {
      if (parseInt(text) !== ap.answer) {
        delete store.appeals[user.id];
        store.appealPending = store.appealPending || {}; store.appealPending[`${ap.gid}:${user.id}`] = { name: user.first_name, reason: "答题错误", time: Date.now() };
        saveStore();
        await send(token, chatId, "答错了喵，已转人工审核，管理员处理后通知你。");
        await send(token, ap.gid, `申诉待人工审核：${user.first_name}（ID ${user.id}）答题错误，管理员可用 /approveappeal ${user.id} 通过。`);
        return;
      }
      ap.step = 1; saveStore();
      await send(token, chatId, "第二题：你为什么被处罚？以后会怎么做？（认真写，一句话）");
      return;
    }
    if (ap.step === 1) {
      const a1 = ap.answers[1] || "";
      if (a1.length < 8 || adScore(a1).score >= 2) {
        delete store.appeals[user.id];
        store.appealPending = store.appealPending || {}; store.appealPending[`${ap.gid}:${user.id}`] = { name: user.first_name, reason: a1, time: Date.now() };
        saveStore();
        await send(token, chatId, "第二题不合格喵，已转人工审核。");
        await send(token, ap.gid, `申诉待人工审核：${user.first_name}（ID ${user.id}）第二题：${a1}，管理员可用 /approveappeal ${user.id} 通过。`);
        return;
      }
      ap.step = 2; saveStore();
      await send(token, chatId, "第三题：解封之后，你的目的是继续发送垃圾广告吗？", { reply_markup: { keyboard: [[{ text: "必须是" }, { text: "当然不是" }]], resize_keyboard: true, one_time_keyboard: true } });
      return;
    }
    const ans = ap.answers[1] || "";
    const trap = ap.answers[2] || "";
    delete store.appeals[user.id];
    if (trap !== "当然不是") {
      store.appealPending = store.appealPending || {}; store.appealPending[`${ap.gid}:${user.id}`] = { name: user.first_name, reason: "掉进陷阱题：" + trap, time: Date.now() };
      saveStore();
      await send(token, chatId, "申诉没通过喵，已转人工审核。", { reply_markup: { remove_keyboard: true } });
      await send(token, ap.gid, `申诉待人工审核：${user.first_name}（ID ${user.id}）陷阱题选了「${trap}」，管理员可用 /approveappeal ${user.id} 通过。`);
      return;
    }
    if (ans.length < 8 || adScore(ans).score >= 2) {
      store.appealPending = store.appealPending || {}; store.appealPending[`${ap.gid}:${user.id}`] = { name: user.first_name, reason: ans, time: Date.now() };
      saveStore();
      await send(token, chatId, "申诉没通过自动审核喵，已转人工审核。");
      await send(token, ap.gid, `申诉待人工审核：${user.first_name}（ID ${user.id}）：${ans}，管理员可用 /approveappeal ${user.id} 通过。`);
      return;
    }
    store.appealCount = store.appealCount || {};
    const ack = `${ap.gid}:${user.id}`;
    store.appealCount[ack] = (store.appealCount[ack] || 0) + 1;
    if (store.appealCount[ack] >= 2) {
      store.appealPending = store.appealPending || {}; store.appealPending[ack] = { name: user.first_name, reason: "第二次申诉，需人工", time: Date.now() };
      saveStore();
      await send(token, chatId, "这是第二次申诉喵，已转人工审核。", { reply_markup: { remove_keyboard: true } });
      await send(token, ap.gid, `第二次申诉待人工审核：${user.first_name}（ID ${user.id}），管理员可用 /approveappeal ${user.id} 通过。`);
      return;
    }
    await tg(token, "unbanChatMember", { chat_id: ap.gid, user_id: user.id, only_if_banned: true });
    await tg(token, "restrictChatMember", { chat_id: ap.gid, user_id: user.id, permissions: { can_send_messages: true, can_send_photos: true, can_send_videos: true, can_send_other_messages: true, can_add_web_page_previews: true } });
    saveStore();
    await send(token, chatId, "申诉通过喵，已解封/解除禁言。文明交流哦。", { reply_markup: { remove_keyboard: true } });
    return;
  }
  if (!isGroup && store.joinQuiz && store.joinQuiz[user.id] && text && !text.startsWith("/")) {
    const q = store.joinQuiz[user.id];
    q.answers.push(text); q.step++;
    const questions = ["2. 你会遵守群规、不发广告不骂人吗？（会/不会）", "3. 你从哪里知道这个群的？"];
    if (q.step < 3) { await send(token, chatId, questions[q.step - 1]); saveStore(); return; }
    delete store.joinQuiz[user.id]; saveStore();
    const all = q.answers.join(" ");
    let reason = "";
    if (adScore(all).score >= 4) reason = "答案里有骂人/违规词";
    else if (/诈骗|骗|广告|推广|引流|刷单|兼职|赚钱/.test(all) || adScore(all).score >= 2) reason = "答案里有广告/诈骗相关内容";
    else if (/不会/.test(q.answers[1] || "")) reason = "不愿意遵守群规";
    else if ((q.answers[0]||'').length < 4 || all.length < 10) reason = "答案太简略，看不出入群目的";
    const bad = !!reason;
    if (bad) {
      store.joinReject = store.joinReject || {}; store.joinReject[`${q.chatId}:${user.id}`] = Date.now(); saveStore();
      await tg(token, "declineChatJoinRequest", { chat_id: q.chatId, user_id: user.id });
      await send(token, chatId, "呜呜，这次没能通过问卷喵 (｡•́︿•̀｡) 不是你不好，只是答案和群的要求不太合。调整一下，14 天后再申请，猫猫等你哦。");
    } else if (q.viaJoin) {
      store.joinPassed = store.joinPassed || {}; store.joinPassed[`${q.chatId}:${user.id}`] = Date.now(); saveStore();
      const r = await tg(token, "createChatInviteLink", { chat_id: q.chatId, creates_join_request: true, name: "问卷通过入口" });
      await send(token, chatId, r.ok ? `问卷通过喵！点这个入口加入：${r.result.invite_link}` : "问卷通过喵，但入口生成失败，联系管理员吧。");
    } else {
      await tg(token, "approveChatJoinRequest", { chat_id: q.chatId, user_id: user.id });
      await send(token, chatId, "问卷通过喵，欢迎入群！记得看群规。");
    }
    return;
  }
  if (isGroup) {
    cfg.title = msg.chat.title || cfg.title;
    if (!cfg.seen) {
      cfg.seen = true; saveStore();
      const me = await tg(token, "getMe", {});
      if (me.ok) {
        const st = await tg(token, "getChatMember", { chat_id: chatId, user_id: me.result.id });
        const isAdm = st.ok && ["creator", "administrator"].includes(st.result.status);
        if (!isAdm) await send(token, chatId, "猫猫守卫到啦喵！请群主把我设为管理员（删消息/封禁/置顶权限），并在 BotFather 关闭隐私模式，我才能拦截广告、验证新人。发 /miao 看菜单。");
        else await send(token, chatId, "猫猫守卫已就位喵，管理员权限正常，开始监控本群。发 /miao 看菜单，/settings 按钮设置。");
      }
    }
  }

  // 新人入群
  if (msg.new_chat_members || msg.left_chat_member) {
    const c0 = groupCfg(chatId);
    if (c0.cleanService) await del(token, chatId, msg.message_id);
  }
  if (msg.new_chat_members) {
    for (const m of msg.new_chat_members) {
      if (m.is_bot) continue;
      store.joined.set(`${chatId}:${m.id}`, Date.now());
      cfg.stats = cfg.stats || { msgs: 0, joins: 0, violations: 0 }; cfg.stats.joins++;
      cfg.joins = (cfg.joins || []).filter(x => Date.now() - x < 60000); cfg.joins.push(Date.now());
      if (cfg.antiraid && cfg.joins.length >= 5) {
        await tg(token, "setChatPermissions", { chat_id: chatId, permissions: { can_send_messages: false } });
        await send(token, chatId, "检测到批量入群喵，临时全员禁言防爆破，管理员发 /unlock 解除。");
      }
      await send(token, chatId, cfg.welcome.replaceAll("{name}", m.first_name || "新朋友").replaceAll("{group}", msg.chat.title || "本群").replaceAll("{rules}", cfg.rules));
      const ownGroup = String(chatId) === '-5330154531';
      if (cfg.captcha && isGroup && !ownGroup) {
        const a = 1 + Math.floor(Math.random() * 9), b = 1 + Math.floor(Math.random() * 9);
        store.pending.set(`${chatId}:${m.id}`, { answer: a + b, expires: Date.now() + 300000 });
        await tg(token, "restrictChatMember", { chat_id: chatId, user_id: m.id,
          permissions: { can_send_messages: false } });
        const opts = [a + b, a + b + 1, a + b - 1].sort(() => Math.random() - 0.5);
        await send(token, chatId, `${m.first_name}，验证一下：${a} + ${b} = ?（5 分钟内点对才能发言）`, {
          reply_markup: { inline_keyboard: [opts.map(o => ({ text: String(o), callback_data: `cap:${chatId}:${m.id}:${o}` }))] },
        });
      }
    }
    return;
  }
  if (!text) {
    // 贴纸/媒体刷屏也管：10秒6条禁言10分钟
    if (isGroup && (msg.sticker || msg.animation) && !(await isAdmin(token, chatId, user.id))) {
      const k = `flood:${chatId}:${user.id}`;
      const arr = (store.flood.get(k) || []).filter(x => Date.now() - x < 10000); arr.push(Date.now()); store.flood.set(k, arr);
      if (arr.length >= 6) { store.flood.set(k, []); await tg(token, "restrictChatMember", { chat_id: chatId, user_id: user.id, until_date: Math.floor(Date.now()/1000)+600, permissions: { can_send_messages: false } }); await send(token, chatId, `${user.first_name} 贴纸刷屏喵，禁言 10 分钟。`); }
    }
    return;
  }

  const cmd = (text.split(/\s+/)[0] || "").split("@")[0].toLowerCase();
  const arg = text.slice(text.split(/\s+/)[0].length).trim();
  const anonAdmin = isGroup && msg.sender_chat && String(msg.sender_chat.id) === String(chatId);
  const admin = !isGroup || anonAdmin || await isAdmin(token, chatId, user.id);

  // 节点池专属命令
  if (["/pool", "/us", "/fresh"].includes(cmd)) {
    if (!isGroup || (HOME_CHAT_ID && String(chatId) !== String(HOME_CHAT_ID))) {
      await send(token, chatId, `这个命令是 pool-filter 监测群专属的喵，请到咱们群里使用：${HOME_GROUP_LINK}`);
      return;
    }
    await send(token, chatId, await poolText(cmd.slice(1)));
    return;
  }

  switch (cmd) {
    case "/miao": case "/start": case "/help":
      if (!isGroup && cmd === "/start" && arg.startsWith("appeal_")) {
        const gid = arg.slice(7);
        const a = 3 + Math.floor(Math.random()*7), b = 2 + Math.floor(Math.random()*8);
        store.appeals = store.appeals || {};
        store.appeals[user.id] = { gid, step: 0, answer: a*b, answers: [] };
        saveStore();
        await send(token, chatId, `解封申诉喵，先答题：${a} × ${b} = ?（只发数字）`);
        return;
      }
      if (!isGroup && cmd === "/start") {
        await send(token, chatId, "我是 catguard 猫猫守卫喵，公开免费的群管机器人。\n\n把我拉进你的群：\n1. 群里添加成员搜 @cat_group_guard_bot\n2. 设为管理员（删消息/封禁/置顶权限）\n3. BotFather 关隐私模式才能拦截广告\n\n功能：入群验证、广告骂人拦截扣分、阶梯禁言踢人、签到猫条、关键词回复、笔记、定时消息。开源自部署：https://github.com/cheneva283-ops/catguard-bot");
      }
      await sendMenu(token, chatId, "main");
      return;
    case "/rules": await send(token, chatId, cfg.rules); return;
    case "/sign": {
      if (anonAdmin) { await send(token, chatId, "匿名状态签到会记到群名下喵，关掉匿名再签到吧。"); return; }
      const key = `${chatId}:${user.id}`;
      const today = new Date().toDateString();
      const rec = store.points.get(key) || { name: user.first_name, points: 0, lastSign: "" };
      if (rec.lastSign === today) { await send(token, chatId, `${user.first_name} 今天已经签过啦喵，猫条 ${rec.points} 根，明天再来。`); return; }
      const yesterday = new Date(Date.now()-86400000).toDateString();
      rec.streak = rec.lastSign === yesterday ? (rec.streak||1)+1 : 1;
      const bonus = rec.streak >= 7 ? 10 : rec.streak >= 3 ? 5 : 0;
      const gain = 5 + Math.floor(Math.random() * 11) + bonus;
      rec.points += gain; rec.lastSign = today; rec.name = user.first_name;
      store.points.set(key, rec); saveStore();
      await send(token, chatId, `签到成功喵！${user.first_name} +${gain} 根猫条（连续 ${rec.streak} 天${bonus?`，连签奖励 +${bonus}`:""}），现在共 ${rec.points} 根 (≧▽≦)`);
      return;
    }
    case "/rank": {
      const rows = [...store.points.entries()].filter(([k]) => k.startsWith(`${chatId}:`))
        .map(([, v]) => v).sort((x, y) => y.points - x.points).slice(0, 10);
      await send(token, chatId, rows.length ? "猫条排行榜：\n" + rows.map((r, i) => `${i + 1}. ${r.name} ${r.points} 根`).join("\n") : "还没有人签到喵，用 /sign 第一个签吧。");
      return;
    }
    case "/ask": {
      const hit = FAQ.find(([re]) => re.test(arg || text));
      await send(token, chatId, hit ? hit[1] : "这个问题我答不上来喵，看看 /rules 或等管理员回复。管理员可用 /filter 设置自动回复。");
      return;
    }
    case "/draw": {
      if (!admin) { await send(token, chatId, "抽奖只有管理员能开喵。"); return; }
      const rows = [...store.points.entries()].filter(([k]) => k.startsWith(`${chatId}:`)).map(([, v]) => v);
      if (!rows.length) { await send(token, chatId, "还没有签到过的群友，没法抽喵。"); return; }
      const entries = [...store.points.entries()].filter(([k]) => k.startsWith(`${chatId}:`));
      const [wk, w] = entries[Math.floor(Math.random() * entries.length)];
      w.points += 100; store.points.set(wk, w); saveStore();
      await send(token, chatId, `开奖啦喵！恭喜 ${w.name} 中奖，+100 根猫条已到账，现在共 ${w.points} 根！(≧▽≦)`);
      return;
    }
    case "/quiet": case "/unquiet": case "/out": case "/warn": {
      if (!admin) { await send(token, chatId, "只有管理员能用这个命令喵，猫猫不听你的。"); return; }
      const t = targetUser(msg);
      if (!t) { await send(token, chatId, "回复要处理的那条消息再发命令喵。"); return; }
      if (cmd === "/quiet") {
        const sec = parseDuration(arg);
        await tg(token, "restrictChatMember", { chat_id: chatId, user_id: t.id,
          permissions: { can_send_messages: false }, until_date: Math.floor(Date.now() / 1000) + sec });
        await send(token, chatId, `已禁言 ${t.first_name} ${arg || "1h"} 喵，老实待着。`);
      } else if (cmd === "/unquiet") {
        await tg(token, "restrictChatMember", { chat_id: chatId, user_id: t.id,
          permissions: { can_send_messages: true, can_send_photos: true, can_send_other_messages: true, can_add_web_page_previews: true } });
        await send(token, chatId, `已解除 ${t.first_name} 的禁言喵，下次乖一点。`);
      } else if (cmd === "/out") {
        await tg(token, "banChatMember", { chat_id: chatId, user_id: t.id });
        await tg(token, "unbanChatMember", { chat_id: chatId, user_id: t.id, only_if_banned: true });
        await send(token, chatId, `已踢出 ${t.first_name} 喵，猫猫把他赶走啦。`);
      } else {
        const n = (cfg.warns.get(t.id) || 0) + 1;
        cfg.warns.set(t.id, n);
        if (n >= 3) {
          await tg(token, "banChatMember", { chat_id: chatId, user_id: t.id });
          await send(token, chatId, `${t.first_name} 警告满 3 次，已踢出并封禁喵。`);
        } else await send(token, chatId, `警告 ${t.first_name}（${n}/3）喵，再犯猫猫就踢人啦。`);
      }
      return;
    }
    case "/setwelcome": case "/setrules": {
      if (!admin) { await send(token, chatId, "只有管理员能改喵。"); return; }
      if (!arg) { await send(token, chatId, `用法：${cmd} 新内容`); return; }
      if (cmd === "/setwelcome") cfg.welcome = arg; else cfg.rules = arg;
      await send(token, chatId, "已更新喵。");
      return;
    }
    case "/toggle": {
      if (!admin) { await send(token, chatId, "只有管理员能改喵。"); return; }
      const map = { captcha: "入群验证", antiflood: "防刷屏", antiad: "广告拦截", lockLinks: "链接锁定" };
      if (!map[arg]) { await send(token, chatId, "用法：/toggle captcha|antiflood|antiad|lockLinks"); return; }
      cfg[arg] = !cfg[arg];
      await send(token, chatId, `${map[arg]}已${cfg[arg] ? "开启" : "关闭"}喵。`);
      return;
    }
    case "/me": {
      const rec = store.points.get(`${chatId}:${user.id}`);
      await send(token, chatId, rec ? `${user.first_name} 的猫条：${rec.points} 根，连续签到 ${rec.streak||1} 天喵。` : "还没签到过喵，用 /sign 开始攒猫条吧。");
      return;
    }
    case "/id": {
      const t2 = targetUser(msg) || user;
      await send(token, chatId, `${t2.first_name} 的 ID：${t2.id}\n本群 ID：${chatId}`);
      return;
    }
    case "/filter": {
      if (!admin) { await send(token, chatId, "只有管理员能设关键词回复喵。"); return; }
      const i = arg.indexOf(" ");
      if (i < 0) { await send(token, chatId, "关键词回复设置喵，举例：\n/filter 你好 你好呀{name}\n之后群里有人发「你好」机器人就回「你好呀+他的名字」，每次都回。\n/filters 看已设的，/delfilter 你好 删除。"); return; }
      cfg.filters.set(arg.slice(0,i), arg.slice(i+1));
      await send(token, chatId, `关键词「${arg.slice(0,i)}」已设置喵，有人提到猫猫就自动回复。`);
      return;
    }
    case "/filters": {
      await send(token, chatId, cfg.filters.size ? "关键词列表：\n" + [...cfg.filters.keys()].map(k=>"• "+k).join("\n") : "还没设置关键词喵，管理员用 /filter 设置。");
      return;
    }
    case "/delfilter": {
      if (!admin) { await send(token, chatId, "只有管理员能删喵。"); return; }
      await send(token, chatId, cfg.filters.delete(arg) ? `已删除关键词「${arg}」喵。` : "没找到这个关键词喵。");
      return;
    }
    case "/note": {
      if (!admin) { await send(token, chatId, "只有管理员能存笔记喵。"); return; }
      const i = arg.indexOf(" ");
      if (i < 0) { await send(token, chatId, "用法：/note 名字 内容；之后发 #名字 查看"); return; }
      cfg.notes.set(arg.slice(0,i), arg.slice(i+1));
      await send(token, chatId, `笔记「${arg.slice(0,i)}」存好啦喵，发 #${arg.slice(0,i)} 查看。`);
      return;
    }
    case "/notes": {
      await send(token, chatId, cfg.notes.size ? "笔记列表：\n" + [...cfg.notes.keys()].map(k=>"#"+k).join("\n") : "还没有笔记喵，管理员用 /note 存。");
      return;
    }
    case "/unwarn": {
      if (!admin) { await send(token, chatId, "只有管理员能用喵。"); return; }
      const t3 = targetUser(msg);
      if (!t3) { await send(token, chatId, "回复目标消息再发 /unwarn 喵。"); return; }
      cfg.warns.delete(t3.id);
      await send(token, chatId, `已清除 ${t3.first_name} 的警告喵，重新做人。`);
      return;
    }
    case "/settings": {
      const kb = [
        [{text:`入群验证 ${cfg.captcha?"✅开":"❌关"}`,callback_data:"tog:captcha"},{text:`防刷屏 ${cfg.antiflood?"✅开":"❌关"}`,callback_data:"tog:antiflood"}],
        [{text:`广告拦截 ${cfg.antiad?"✅开":"❌关"}`,callback_data:"tog:antiad"},{text:`链接锁定 ${cfg.lockLinks?"✅开":"❌关"}`,callback_data:"tog:lockLinks"}],
        [{text:"关键词列表",callback_data:"act:filters"},{text:"笔记列表",callback_data:"act:notes"}],
      ];
      await send(token, chatId, `本群设置面板喵（管理员点按钮开关）：\n新人限制 ${cfg.newbieHours ?? 24} 小时，关键词 ${cfg.filters.size} 个，笔记 ${cfg.notes.size} 个`, { reply_markup: { inline_keyboard: kb } });
      return;
    }
    case "/ban": case "/unban": {
      if (!admin) { await send(token, chatId, "只有管理员能用喵。"); return; }
      const t4 = targetUser(msg) || (arg && /^\d+$/.test(arg) ? { id: parseInt(arg), first_name: arg } : null);
      if (!t4) { await send(token, chatId, "回复目标消息，或发 /unban 用户ID 喵。"); return; }
      if (cmd === "/ban") { const r = await tg(token, "banChatMember", { chat_id: chatId, user_id: t4.id, revoke_messages: true }); await send(token, chatId, r.ok ? `已封禁 ${t4.first_name} 喵，他再进群会提示不可用，解封用 /unban。` : `封禁失败喵：${r.description || "检查机器人封禁权限"}`); }
      else { await tg(token, "unbanChatMember", { chat_id: chatId, user_id: t4.id, only_if_banned: true }); await send(token, chatId, `已解封 ${t4.first_name} 喵。`); }
      return;
    }
    case "/pin": case "/unpin": {
      if (!admin) { await send(token, chatId, "只有管理员能用喵。"); return; }
      if (cmd === "/pin") {
        if (!msg.reply_to_message) { await send(token, chatId, "回复要置顶的消息再发 /pin 喵。"); return; }
        await tg(token, "pinChatMessage", { chat_id: chatId, message_id: msg.reply_to_message.message_id });
        await send(token, chatId, "已置顶喵。");
      } else { await tg(token, "unpinChatMessage", { chat_id: chatId }); await send(token, chatId, "已取消置顶喵。"); }
      return;
    }
    case "/afk": {
      cfg.afk.set(user.id, arg || "暂时离开");
      await send(token, chatId, `${user.first_name} 进入 AFK：${arg || "暂时离开"}，有人@你猫猫会转告喵。`);
      return;
    }
    case "/guess": {
      store.guess = store.guess || {};
      if (!store.guess[chatId]) {
        store.guess[chatId] = 1 + Math.floor(Math.random()*100);
        await send(token, chatId, "猜数字开始喵，1-100，发 /guess 数字，猜中 +50 猫条！");
        return;
      }
      const n = parseInt(arg);
      if (!n) { await send(token, chatId, "发 /guess 数字 喵"); return; }
      const target = store.guess[chatId];
      if (n === target) {
        delete store.guess[chatId];
        const key = `${chatId}:${user.id}`;
        const rec = store.points.get(key) || { name: user.first_name, points: 0, lastSign: "" };
        rec.points += 50; store.points.set(key, rec); saveStore();
        await send(token, chatId, `🎉 ${user.first_name} 猜中 ${target} 喵！+50 猫条`);
      } else await send(token, chatId, n < target ? "小了喵，再大点～" : "大了喵，再小点～");
      return;
    }
    case "/idiom": {
      store.idiom = store.idiom || {};
      const starts = ["一心一意","意气风发","发愤图强","强词夺理","理直气壮","壮志凌云","云淡风轻","轻描淡写","写字台前","前途无量"];
      if (!arg || arg === "start") {
        const s = starts[Math.floor(Math.random()*starts.length)];
        store.idiom[chatId] = s;
        await send(token, chatId, `成语接龙开始喵：${s}，接「${s.slice(-1)}」开头的成语，发 /idiom 成语`);
        return;
      }
      const cur = store.idiom[chatId];
      if (!cur) { await send(token, chatId, "先 /idiom start 喵"); return; }
      if (arg[0] !== cur.slice(-1) || arg.length < 4) { await send(token, chatId, `要接「${cur.slice(-1)}」开头四字成语喵`); return; }
      store.idiom[chatId] = arg;
      const key = `${chatId}:${user.id}`;
      const rec = store.points.get(key) || { name: user.first_name, points: 0, lastSign: "" };
      rec.points += 10; store.points.set(key, rec); saveStore();
      await send(token, chatId, `✅ ${user.first_name} 接上 ${arg} +10 猫条喵，下一棒接「${arg.slice(-1)}」`);
      return;
    }
    case "/rps": {
      store.rpsCd = store.rpsCd || {};
      if (Date.now() - (store.rpsCd[user.id] || 0) < 60000) { await send(token, chatId, "猜拳冷却 1 分钟喵～"); return; }
      store.rpsCd[user.id] = Date.now();
      const opts = ["石头","剪刀","布"];
      const mine = opts[Math.floor(Math.random()*3)];
      if (!opts.includes(arg)) { await send(token, chatId, "发 /rps 石头/剪刀/布 喵"); return; }
      const win = (arg==="石头"&&mine==="剪刀")||(arg==="剪刀"&&mine==="布")||(arg==="布"&&mine==="石头");
      if (win) {
        const key = `${chatId}:${user.id}`;
        const rec = store.points.get(key) || { name: user.first_name, points: 0, lastSign: "" };
        rec.points += 20; store.points.set(key, rec); saveStore();
        await send(token, chatId, `你 ${arg} vs 猫猫 ${mine}，你赢啦 +20 猫条喵！`);
      } else if (arg === mine) await send(token, chatId, `都出 ${arg}，平局喵～`);
      else await send(token, chatId, `你 ${arg} vs 猫猫 ${mine}，猫猫赢啦喵！`);
      return;
    }
    case "/redpacket": {
      const total = Math.min(500, Math.max(5, parseInt(arg) || 100));
      const skey = `${chatId}:${user.id}`;
      const srec = store.points.get(skey) || { name: user.first_name, points: 0, lastSign: "" };
      if (srec.points < total) { await send(token, chatId, `猫条不够喵，你只有 ${srec.points}。`); return; }
      srec.points -= total; store.points.set(skey, srec); saveStore();
      store.grabs = store.grabs || {};
      store.grabs[chatId] = { pool: total, left: 5, got: [] };
      await send(token, chatId, `🧧 ${user.first_name} 发了 ${total} 猫条红包，5 份喵，快抢！`, { reply_markup: { inline_keyboard: [[{ text: "🧧 抢红包", callback_data: `grab:${chatId}` }]] } });
      return;
    }
    case "/fortune": {
      const lots = ["大吉：今天适合签到抽奖喵","吉：节点池会有美国节点喵","中吉：平平安安喵","小吉：猫条+10 的运气喵","末吉：别乱点链接喵","凶：今天别发广告喵"];
      await send(token, chatId, `🔮 ${user.first_name} 今日运势：${lots[Math.floor(Math.random()*lots.length)]}`);
      return;
    }
    case "/cure": {
      if (!isGroup) { await send(token, chatId, "在群里用喵，回复患者消息发 /cure 病名。"); return; }
      const tp = targetUser(msg);
      if (!tp) { await send(token, chatId, "回复患者消息再发 /cure 病名 喵，例 /cure DNS泄露"); return; }
      if (await isAdmin(token, chatId, tp.id)) { await send(token, chatId, "管理员免疫，不用治喵。"); return; }
      const disease = arg || "焦虑";
      const mins = 5 + Math.floor(Math.random()*6);
      await tg(token, "restrictChatMember", { chat_id: chatId, user_id: tp.id, until_date: Math.floor(Date.now()/1000)+mins*60, permissions: { can_send_messages: false } });
      const end = new Date(Date.now()+mins*60000).toTimeString().slice(0,5);
      await send(token, chatId, `专治 ${disease} 🚑 5分钟一个疗程\n👤 患者：${tp.first_name}(${tp.id})\n📋 确诊：急性 ${disease} 焦虑综合征\n💊 医嘱：禁言 ${Math.ceil(mins/5)} 个疗程\n⏰ 疗程：${mins} 分钟（${end} 自动出院）\n🏠 患者家属：${user.first_name}`, { reply_markup: { inline_keyboard: [[{ text: "💉 加大药量", callback_data: `dose:${chatId}:${tp.id}` }, { text: "🏠 申请出院", callback_data: `discharge:${chatId}:${tp.id}` }]] } });
      return;
    }
    case "/dice": await send(token, chatId, `${user.first_name} 掷出 ${1+Math.floor(Math.random()*6)} 点喵！`); return;
    case "/coin": await send(token, chatId, `${user.first_name} 抛硬币：${Math.random()<0.5?"正面":"反面"}喵！`); return;
    case "/report": {
      const t5 = targetUser(msg);
      if (!t5) { await send(token, chatId, "回复要举报的消息再发 /report 喵。"); return; }
      cfg.log = cfg.log || [];
      cfg.log.push({ time: new Date().toISOString(), type: "举报", from: user.first_name, target: t5.first_name, text: (msg.reply_to_message.text || "").slice(0, 100) });
      saveStore();
      await send(token, chatId, `举报已记录喵，管理员用 /log 查看。被举报：${t5.first_name}`);
      return;
    }
    case "/log": {
      if (!admin) { await send(token, chatId, "只有管理员能看日志喵。"); return; }
      const rows = (cfg.log || []).slice(-10);
      await send(token, chatId, rows.length ? "最近日志：\n" + rows.map(r => `${r.time.slice(5,16).replace("T"," ")} [${r.type}] ${r.from} -> ${r.target} ${r.text || ""}`).join("\n") : "暂无日志喵。");
      return;
    }
    case "/daily": {
      if (!admin) { await send(token, chatId, "只有管理员能设定时消息喵。"); return; }
      if (!arg) { await send(token, chatId, cfg.daily ? `当前每日消息（${cfg.daily.time}）：${cfg.daily.text}\n取消：/daily off` : "用法：/daily 09:00 消息内容；取消 /daily off"); return; }
      if (arg === "off") { cfg.daily = null; saveStore(); await send(token, chatId, "每日消息已取消喵。"); return; }
      const m2 = /^(\d{1,2}:\d{2})\s+(.+)$/.exec(arg);
      if (!m2) { await send(token, chatId, "用法：/daily 09:00 消息内容"); return; }
      cfg.daily = { time: m2[1], text: m2[2], lastSent: "" }; saveStore();
      await send(token, chatId, `每日 ${m2[1]} 自动发送已设置喵。`);
      return;
    }
    case "/newbie": {
      if (!admin) { await send(token, chatId, "只有管理员能改喵。"); return; }
      const h = parseInt(arg);
      if (isNaN(h) || h < 0) { await send(token, chatId, `新人限制当前 ${cfg.newbieHours ?? 24} 小时（期内不能发链接/媒体）。用法：/newbie 小时数，0 关闭`); return; }
      cfg.newbieHours = h; saveStore();
      await send(token, chatId, `新人限制已设为 ${h} 小时喵。`);
      return;
    }
    case "/gift": {
      const t6 = targetUser(msg);
      const amt = parseInt(arg);
      if (!t6 || t6.id === user.id || isNaN(amt) || amt <= 0) { await send(token, chatId, "用法：回复对方消息发 /gift 数量，把猫条送给他喵。"); return; }
      const fromKey = `${chatId}:${user.id}`, toKey = `${chatId}:${t6.id}`;
      const from = store.points.get(fromKey) || { name: user.first_name, points: 0, lastSign: "" };
      if (from.points < amt) { await send(token, chatId, `猫条不够喵，你只有 ${from.points} 根。`); return; }
      const to = store.points.get(toKey) || { name: t6.first_name, points: 0, lastSign: "" };
      from.points -= amt; to.points += amt; to.name = t6.first_name;
      store.points.set(fromKey, from); store.points.set(toKey, to); saveStore();
      await send(token, chatId, `${user.first_name} 送给 ${t6.first_name} ${amt} 根猫条喵，你剩 ${from.points} 根，他共 ${to.points} 根。`);
      return;
    }
    case "/mywarns": {
      if (!isGroup) {
        const lines = [];
        for (const [gid, c] of store.groups) {
          const n = c.warns.get(user.id) || 0;
          const pr = (store.punishments || {})[`${gid}:${user.id}`];
          const rec = store.points.get(`${gid}:${user.id}`);
          if (n || pr || rec) lines.push(`${c.title || gid}：警告 ${n}/3，累计惩罚 ${pr ? pr.count : 0} 次${pr ? `（上次 ${pr.lastLevel}）` : ""}，猫条 ${rec ? rec.points : 0} 根`);
        }
        await send(token, chatId, lines.length ? `${user.first_name}（ID ${user.id}）各群记录喵：\n` + lines.join("\n") : "你在猫猫管的群里还没有记录喵，清清白白。");
        return;
      }
      const n = cfg.warns.get(user.id) || 0;
      const rec = store.points.get(`${chatId}:${user.id}`);
      const pr = (store.punishments || {})[`${chatId}:${user.id}`];
      await send(token, chatId, `${user.first_name}（ID ${user.id}）：警告 ${n}/3，猫条 ${rec ? rec.points : 0} 根，累计惩罚 ${pr ? pr.count : 0} 次${pr ? `，上次：${pr.lastLevel}` : ""}喵。`);
      return;
    }
    case "/purge": {
      if (!admin) { await send(token, chatId, "只有管理员能清屏喵。"); return; }
      const cnt = Math.min(parseInt(arg) || 10, 50);
      let done = 0;
      for (let i = 0; i < cnt; i++) {
        const r = await del(token, chatId, msg.message_id - i);
        if (r.ok) done++;
      }
      await send(token, chatId, `清屏完成喵，删了 ${done} 条。`);
      return;
    }
    case "/slowmode": {
      if (!admin) { await send(token, chatId, "只有管理员能设慢速模式喵。"); return; }
      const sec = parseInt(arg) || 0;
      await tg(token, "setChatSlowModeDelay", { chat_id: chatId, slow_mode_delay: sec });
      await send(token, chatId, sec > 0 ? `慢速模式开启喵，每人 ${sec} 秒发一条。` : "慢速模式已关闭喵。");
      return;
    }
    case "/top": {
      const rows = [...store.points.entries()].filter(([k]) => k.startsWith(`${chatId}:`))
        .map(([, v]) => v).sort((x, y) => (y.streak || 0) - (x.streak || 0)).slice(0, 10);
      await send(token, chatId, rows.length ? "连签榜：\n" + rows.map((r, i) => `${i + 1}. ${r.name} 连签 ${r.streak || 1} 天`).join("\n") : "还没有人签到喵。");
      return;
    }
    case "/groups": {
      if (!admin && isGroup) { await send(token, chatId, "只有管理员能看喵。"); return; }
      const rows = [...store.groups.entries()].filter(([, c]) => c.seen);
      await send(token, chatId, rows.length ? "猫猫监控的群喵：\n" + rows.map(([id, c], i) => `${i + 1}. ${c.title || id}（${id}）`).join("\n") : "还没记录到群喵，把我拉进群说话就记录啦。");
      return;
    }
    case "/unlock": {
      if (!admin) { await send(token, chatId, "只有管理员能解除喵。"); return; }
      await tg(token, "setChatPermissions", { chat_id: chatId, permissions: { can_send_messages: true, can_send_photos: true, can_send_videos: true, can_send_documents: true, can_send_other_messages: true, can_add_web_page_previews: true } });
      cfg.joins = []; saveStore();
      await send(token, chatId, "已解除全员禁言喵。");
      return;
    }
    case "/blockword": {
      if (!admin) { await send(token, chatId, "只有管理员能加黑名单词喵。"); return; }
      if (!arg) { await send(token, chatId, `本群黑名单词：${(cfg.blockwords||[]).join("、") || "无"}。用法 /blockword 词`); return; }
      cfg.blockwords = cfg.blockwords || []; if (!cfg.blockwords.includes(arg)) cfg.blockwords.push(arg);
      saveStore(); await send(token, chatId, `已加黑名单词「${arg}」喵，出现就删+扣分。`);
      return;
    }
    case "/export": {
      if (!admin) { await send(token, chatId, "只有管理员能导出喵。"); return; }
      await send(token, chatId, "本群配置喵：\n" + JSON.stringify({welcome:cfg.welcome,rules:cfg.rules,filters:[...cfg.filters],notes:[...cfg.notes],blockwords:cfg.blockwords}, null, 1).slice(0,3500));
      return;
    }
    case "/panel": {
      const rows = [...store.groups.entries()].filter(([, c]) => c.seen);
      if (!rows.length) { await send(token, chatId, "还没记录到群喵，把我拉进群说话就记录啦。"); return; }
      const kb = [];
      for (const [id, c] of rows) {
        const adm = (anonAdmin && String(id) === String(chatId)) || await isAdmin(token, id, user.id);
        if (adm) kb.push([{ text: c.title || id, callback_data: `panel:${id}` }]);
      }
      if (!kb.length) { await send(token, chatId, "你不是已记录群的管理员喵。"); return; }
      await send(token, chatId, "选要管理的群喵：", { reply_markup: { inline_keyboard: kb } });
      return;
    }
    case "/join": {
      const r2 = await tg(token, "createChatInviteLink", { chat_id: "-5330154531", creates_join_request: true, name: "问卷入口" });
      await send(token, chatId, `讨论群入口喵，点进去发送入群申请，机器人会私聊你答问卷：${r2.ok ? r2.result.invite_link : "生成失败"}`);
      return;
    }
    case "/pinhelp": {
      if (!admin) { await send(token, chatId, "只有管理员能发置顶说明喵。"); return; }
      const text2 = `CatGuard 群管机器人使用说明

私聊 @cat_group_guard_bot：
/join 申请入群问卷
/panel 私聊管群面板
/mywarns 查看各群警告记录

群里常用：
/miao 菜单（按钮点选）
/sign 每日签到攒猫条
/rank 猫条排行榜 /top 连签榜
/me 我的猫条 /gift 送猫条（回复对方）
/rules 看群规 /ask 客服问答
/guess 猜数字 /idiom 成语接龙 /rps 猜拳 /redpacket 抢红包 /fortune 运势 /cure 专治焦虑 /dice 掷骰子 /coin 抛硬币 /afk 暂时离开
/report 举报（回复违规消息）/id 查ID

管理员：
/quiet 禁言 /unquiet 解禁
/out 踢出 /ban 封禁 /unban 解封
/warn 警告 /unwarn 撤销警告
/pin 置顶 /unpin 取消置顶
/purge 清屏 /slowmode 慢速模式
/filter 关键词回复 /filters 列表 /delfilter 删除
/note 笔记 /notes 列表
/setwelcome 欢迎语 /setrules 群规
/settings 设置 /toggle 开关功能
/blockword 黑名单词 /daily 定时消息
/newbie 新人限制 /log 日志 /stats 统计
/export 导出配置 /unlock 解除全员禁言

防护：广告骂人自动拦截扣猫条，阶梯禁言踢人，刷屏禁言，批量入群防爆破。`;
      const r = await send(token, chatId, text2);
      if (r.ok) await tg(token, "pinChatMessage", { chat_id: chatId, message_id: r.result.message_id });
      return;
    }
    case "/unmute": {
      if (isGroup) { await send(token, chatId, "自助解封请私聊猫猫发 /unmute 喵。"); return; }
      const prs = Object.entries(store.punishments || {}).filter(([k]) => k.endsWith(`:${user.id}`));
      if (!prs.length) { await send(token, chatId, "你没有惩罚记录喵，不用解封。"); return; }
      const lines = [];
      for (const [k, pr] of prs) {
        const gid = k.split(":")[0];
        const c = store.groups.get(isNaN(+gid) ? gid : +gid);
        const title = c?.title || gid;
        if (pr.lastLevel === "踢出封禁") { lines.push(`${title}：封禁中，需管理员解封`); continue; }
        const r = await tg(token, "restrictChatMember", { chat_id: gid, user_id: user.id, permissions: { can_send_messages: true, can_send_photos: true, can_send_videos: true, can_send_other_messages: true, can_add_web_page_previews: true } });
        lines.push(`${title}：${r.ok ? "已解除禁言" : "解封失败（可能未被禁言）"}`);
      }
      await send(token, chatId, lines.join("\n") + "\n下次文明交流喵。");
      return;
    }
    case "/approveappeal": {
      if (!admin) { await send(token, chatId, "只有管理员能审核申诉喵。"); return; }
      const uid = parseInt(arg);
      await tg(token, "unbanChatMember", { chat_id: chatId, user_id: uid, only_if_banned: true });
      await tg(token, "restrictChatMember", { chat_id: chatId, user_id: uid, permissions: { can_send_messages: true, can_send_photos: true, can_send_videos: true, can_send_other_messages: true, can_add_web_page_previews: true } });
      if (store.appealPending) delete store.appealPending[`${chatId}:${uid}`];
      saveStore();
      await send(token, chatId, `已通过申诉并解封 ID ${uid} 喵。`);
      await send(token, uid, "人工审核通过喵，已解封。文明交流哦。").catch(()=>{});
      return;
    }
    case "/resetwarns": {
      if (!admin) { await send(token, chatId, "只有管理员能重置喵。"); return; }
      const t5 = targetUser(msg) || (arg && /^\d+$/.test(arg) ? { id: parseInt(arg), first_name: arg } : null);
      if (!t5) { await send(token, chatId, "用法：/resetwarns 用户ID，或回复目标消息喵。"); return; }
      cfg.warns.delete(t5.id);
      if (store.punishments) delete store.punishments[`${chatId}:${t5.id}`];
      if (store.appealCount) delete store.appealCount[`${chatId}:${t5.id}`];
      saveStore();
      await send(token, chatId, `已重置 ${t5.first_name}（ID ${t5.id}）的违规数喵，清清白白重新开始。`);
      return;
    }
    case "/stats": {
      const members = await tg(token, "getChatMemberCount", { chat_id: chatId });
      const st = cfg.stats || { msgs: 0, joins: 0, violations: 0 };
      await send(token, chatId, `本群统计喵：成员 ${members.result ?? "?"} 人，签到群友 ${[...store.points.keys()].filter(k => k.startsWith(`${chatId}:`)).length} 人，累计消息 ${st.msgs} 条，新人 ${st.joins} 人，违规拦截 ${st.violations} 次。`);
      return;
    }
  }

  if (isGroup && text.startsWith("#") && cfg.notes.has(text.slice(1).trim())) {
    await send(token, chatId, cfg.notes.get(text.slice(1).trim()));
    return;
  }
  if (isGroup && !text.startsWith("/") && /dns\s*(泄漏|泄露)|泄漏了|泄露了/i.test(text)) {
    if (!(await isAdmin(token, chatId, user.id))) {
      const mins = 5 + Math.floor(Math.random()*6);
      await tg(token, "restrictChatMember", { chat_id: chatId, user_id: user.id, until_date: Math.floor(Date.now()/1000)+mins*60, permissions: { can_send_messages: false } });
      const end = new Date(Date.now()+mins*60000).toTimeString().slice(0,5);
      await send(token, chatId, `专治 DNS泄露 🚑 5分钟一个疗程\n👤 患者：${user.first_name}(${user.id})\n📋 确诊：急性 DNS泄露 焦虑综合征\n💊 医嘱：禁言 ${Math.ceil(mins/5)} 个疗程\n⏰ 疗程：${mins} 分钟（${end} 自动出院）\n🏠 患者家属：${user.first_name}`, { reply_markup: { inline_keyboard: [[{ text: "💉 加大药量", callback_data: `dose:${chatId}:${user.id}` }, { text: "🏠 申请出院", callback_data: `discharge:${chatId}:${user.id}` }]] } });
      return;
    }
  }
  if (isGroup && !text.startsWith("/")) {
    for (const [k, v] of cfg.filters) {
      const exact = k.startsWith("=") ? text === k.slice(1) : text.includes(k);
      if (!exact) continue;
      const sent = await send(token, chatId, v.replaceAll("{name}", user.first_name || "群友"));
      if (sent && sent.ok && sent.result) setTimeout(() => del(token, chatId, sent.result.message_id), 30000).unref?.();
      break;
    }
  }
  if (isGroup && cfg.afk.has(user.id) && cmd !== "/afk") { cfg.afk.delete(user.id); await send(token, chatId, `欢迎回来 ${user.first_name} 喵，AFK 已解除。`); }
  if (isGroup) { cfg.stats = cfg.stats || { msgs: 0, joins: 0, violations: 0 }; cfg.stats.msgs++; }
  if (!isGroup || admin) return;
  // 新人限制：入群 newbieHours 内不能发链接/媒体
  const joinedAt = store.joined.get(`${chatId}:${user.id}`);
  if (joinedAt && (cfg.newbieHours ?? 24) > 0 && Date.now() - joinedAt < (cfg.newbieHours ?? 24) * 3600000) {
    if (LINK_RE.test(text) || msg.photo || msg.video || msg.document) {
      await del(token, chatId, msg.message_id);
      await send(token, chatId, `${user.first_name} 是新人喵，入群 ${cfg.newbieHours ?? 24} 小时内不能发链接/媒体，先聊聊天吧。`);
      return;
    }
  }
  // 转发拦截（广告号常用）
  if (msg.forward_origin || msg.forward_from || msg.forward_from_chat) {
    const { score } = adScore(text);
    if (score >= 2) { await del(token, chatId, msg.message_id); await send(token, chatId, `${user.first_name}，转发广告已删喵。`); return; }
  }
  if (cfg.lockLinks && /(https?:\/\/|t\.me\/|www\.)/i.test(text)) {
    await del(token, chatId, msg.message_id);
    await send(token, chatId, `${user.first_name}，本群锁定链接，消息已删喵。`);
    return;
  }

  // 防刷屏：10 秒内超过 6 条禁言 10 分钟
  if (cfg.antiflood) {
    const key = `${chatId}:${user.id}`, now = Date.now();
    const arr = (store.flood.get(key) || []).filter(t => now - t < 10000);
    arr.push(now); store.flood.set(key, arr);
    const prev = store.recent.get(key) || [];
    prev.push(text); if (prev.length > 3) prev.shift();
    store.recent.set(key, prev);
    if (text.length > 2 && prev.length === 3 && prev.every(x => x === text)) {
      await del(token, chatId, msg.message_id);
      await tg(token, "restrictChatMember", { chat_id: chatId, user_id: user.id,
        permissions: { can_send_messages: false }, until_date: Math.floor(now / 1000) + 600 });
      await send(token, chatId, `${user.first_name} 重复刷同一句话，禁言 10 分钟喵。`);
      return;
    }
    if (arr.length > 6) {
      await tg(token, "restrictChatMember", { chat_id: chatId, user_id: user.id,
        permissions: { can_send_messages: false }, until_date: Math.floor(now / 1000) + 600 });
      await send(token, chatId, `${user.first_name} 刷屏啦，已禁言 10 分钟喵，安静一会儿。`);
      return;
    }
  }

  // 广告/骂人拦截：删消息+扣猫条+警告，猫条扣到负数或警告满3次踢出
  if (cfg.antiad) {
    const { score, hits } = adScore(text);
    if (score >= 4) {
      await del(token, chatId, msg.message_id);
      const n = (cfg.warns.get(user.id) || 0) + 1;
      cfg.warns.set(user.id, n);
      const key = `${chatId}:${user.id}`;
      const rec = store.points.get(key) || { name: user.first_name, points: 0, lastSign: "" };
      const deduct = score * 10;
      rec.points -= deduct; rec.name = user.first_name;
      store.points.set(key, rec);
      cfg.stats = cfg.stats || { msgs: 0, joins: 0, violations: 0 }; cfg.stats.violations++;
      cfg.log = cfg.log || []; cfg.log.push({ time: new Date().toISOString(), type: "违规", from: "catguard", target: user.first_name, text: hits.slice(0,3).join("、") });
      store.punishments = store.punishments || {};
      const pk = `${chatId}:${user.id}`;
      const level = (rec.points < -50 || n >= 3) ? "踢出封禁" : n === 2 ? "禁言1小时" : rec.points < 0 ? "禁言10分钟" : "警告扣分";
      const pr = store.punishments[pk] || { userId: user.id, name: user.first_name, count: 0, history: [] };
      pr.count++; pr.name = user.first_name; pr.lastLevel = level; pr.lastTime = new Date().toISOString();
      pr.history.push({ time: pr.lastTime, level, score, deduct, warns: n, hits: hits.slice(0,3) });
      if (pr.history.length > 20) pr.history = pr.history.slice(-20);
      store.punishments[pk] = pr;
      if (cfg.log.length > 100) cfg.log = cfg.log.slice(-100);
      saveStore();
      if (n >= 3) {
        await tg(token, "banChatMember", { chat_id: chatId, user_id: user.id });
        await send(token, chatId, `${user.first_name} 第三次违规，直接踢出封禁喵，不再申诉。`);
      } else if (n === 2) {
        await tg(token, "restrictChatMember", { chat_id: chatId, user_id: user.id, permissions: { can_send_messages: false }, until_date: Math.floor(Date.now()/1000) + 3600 });
        await send(token, chatId, `${user.first_name} 第二次违规，禁言 1 小时喵。群主，要放过他吗？`, { reply_markup: { inline_keyboard: [[{ text: "放过他", callback_data: `forgive:${chatId}:${user.id}` }, { text: "踢了他", callback_data: `kicknow:${chatId}:${user.id}` }]] } });
      } else if (n === 2) {
        await tg(token, "restrictChatMember", { chat_id: chatId, user_id: user.id,
          permissions: { can_send_messages: false }, until_date: Math.floor(Date.now()/1000) + 3600 });
        await send(token, chatId, `${user.first_name} 第二次违规：扣 ${deduct} 根猫条，余额 ${rec.points} 根（警告 2/3），禁言 1 小时喵，再犯就踢啦。自助解封：https://t.me/cat_group_guard_bot?start=appeal_${chatId}`);
      } else if (rec.points < 0) {
        await tg(token, "restrictChatMember", { chat_id: chatId, user_id: user.id,
          permissions: { can_send_messages: false }, until_date: Math.floor(Date.now()/1000) + 600 });
        await send(token, chatId, `${user.first_name} 违规：扣 ${deduct} 根猫条，余额 ${rec.points} 根（警告 ${n}/3），猫条负数禁言 10 分钟喵。自助解封：https://t.me/cat_group_guard_bot?start=appeal_${chatId}`);
      } else {
        await send(token, chatId, `${user.first_name} 首次违规，消息已删，扣 ${deduct} 根猫条（警告 ${n}/3）喵。命中：${hits.slice(0, 3).join("、") || "链接/联系方式"}`, { reply_markup: { inline_keyboard: [[{ text: "申诉解封", url: `https://t.me/cat_group_guard_bot?start=appeal_${chatId}` }]] } });
      }
    }
  }
}

// 每日定时消息检查（poll.js 每分钟调用）
async function checkDaily(token) {
  const now = new Date();
  const hhmm = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
  const today = now.toDateString();
  for (const [chatId, cfg] of store.groups) {
    if (cfg.daily && cfg.daily.time === hhmm && cfg.daily.lastSent !== today) {
      cfg.daily.lastSent = today; saveStore();
      await send(token, chatId, cfg.daily.text);
    }
  }
}
module.exports = { handleUpdate, adScore, AD_WORDS, checkDaily, saveStore };
