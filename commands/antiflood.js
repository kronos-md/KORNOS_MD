
// ▭▭▰▰▭▭▰▰▭▭▰▰▭▭
// KRØNŌS - ANTIFLOOD
// 👤 Real - Blocks Flood, Caps Flood, Emoji Flood, Long Flood
// Just drop in commands/ folder, no Index.js edit
// ▭▭▰▰▭▭▰▰▭▭▰▰▭▭

const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, '../antiflood-db.json');
const FLOOD_FILE = path.join(__dirname, '../antiflood-data.json');

let db = {};
let floodData = {};

try {
  if (fs.existsSync(DB_FILE))
    db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
} catch {}

try {
  if (fs.existsSync(FLOOD_FILE))
    floodData = JSON.parse(fs.readFileSync(FLOOD_FILE, 'utf8'));
} catch {}

const save = () => {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
  } catch {}

  try {
    fs.writeFileSync(FLOOD_FILE, JSON.stringify(floodData, null, 2));
  } catch {}
};

const MAX_MSGS_5SEC = 4;
const MAX_MSGS_10SEC = 7;
const MAX_LENGTH = 1500;
const MAX_EMOJI = 20;
const MAX_CAPS_PERCENT = 80;
const MAX_SAME_CHAR = 10;
const MAX_LINES = 30;

function countEmoji(str) {
  const m = str.match(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/gu);
  return m ? m.length : 0;
}

function capsPercent(str) {
  const letters = str.replace(/[^a-zA-Z]/g, '');
  if (letters.length < 10) return 0;

  const caps = letters.replace(/[^A-Z]/g, '').length;
  return (caps / letters.length) * 100;
}

function hasSameCharFlood(str) {
  return /(.)\1{9,}/.test(str);
}

async function checkAntiFlood(
  sock, m, from, sender, isAdmin, isOwner, isBotAdmin
) {
  if (!from.endsWith('@g.us')) return false;
  if (!db[from] || !db[from].enabled) return false;
  if (m.key.fromMe) return false;
  if (isAdmin || isOwner) return false;

  const now = Date.now();
  const key = from + '_' + sender;

  if (!floodData[key]) {
    floodData[key] = {
      msgs: [],
      warns: 0,
      mutedUntil: 0
    };
  }

  const user = floodData[key];

  if (user.mutedUntil > now) {
    try {
      await sock.sendMessage(from, { delete: m.key });
    } catch {}
    return true;
  }

  const text =
    m.message?.conversation ||
    m.message?.extendedTextMessage?.text ||
    m.message?.imageMessage?.caption ||
    m.message?.videoMessage?.caption ||
    '';

  user.msgs.push(now);
  user.msgs = user.msgs.filter(t => now - t < 10000);

  const msgs5 = user.msgs.filter(t => now - t < 5000).length;
  const msgs10 = user.msgs.length;

  const isMsgFlood =
    msgs5 >= MAX_MSGS_5SEC ||
    msgs10 >= MAX_MSGS_10SEC;

  const isLongFlood = text.length > MAX_LENGTH;
  const isEmojiFlood = countEmoji(text) > MAX_EMOJI;
  const isCapsFlood =
    capsPercent(text) > MAX_CAPS_PERCENT && text.length > 20;
  const isCharFlood = hasSameCharFlood(text);
  const isLineFlood = text.split('\n').length > MAX_LINES;

  if (
    !isMsgFlood &&
    !isLongFlood &&
    !isEmojiFlood &&
    !isCapsFlood &&
    !isCharFlood &&
    !isLineFlood
  ) {
    save();
    return false;
  }

  user.msgs = [];
  user.warns = (user.warns || 0) + 1;

  const warns = user.warns;
  save();

  const mode = db[from].action || 'warn';

  // Delete flood message
  try {
    await sock.sendMessage(from, { delete: m.key });
  } catch {}

  let reason = 'Message Flood';

  if (isLongFlood)
    reason = `Long Flood (${text.length} chars)`;

  if (isEmojiFlood)
    reason = `Emoji Flood (${countEmoji(text)} emojis)`;

  if (isCapsFlood)
    reason = `Caps Flood (${Math.round(capsPercent(text))}% caps)`;

  if (isCharFlood)
    reason = 'Same Char Flood (aaaaaaa...)';

  if (isLineFlood)
    reason = `Line Flood (${text.split('\n').length} lines)`;

  if (mode === 'delete') {
    await sock.sendMessage(from, {
      text: `🌊 @${sender.split('@')[0]} Flood deleted!
📵 *Reason:* ${reason}
> *KRØNŌS AntiFlood* 👤`,
      mentions: [sender]
    });

    return true;
  }

  if (warns === 1) {
    await sock.sendMessage(from, {
      text: `⚠️ @${sender.split('@')[0]} STOP FLOODING!
🌊 *Reason:* ${reason}
⚠️ *Warn:* 1/3
> *KRØNŌS AntiFlood* 👤`,
      mentions: [sender]
    });

    return true;
  }

  if (warns === 2) {
    user.mutedUntil = now + 60000;
    save();

    await sock.sendMessage(from, {
      text: `🔇 @${sender.split('@')[0]} MUTED 60 sec for flooding!
🌊 *Reason:* ${reason}
⚠️ *Warn:* 2/3
> *Next = Kick*
> *KRØNŌS AntiFlood* 👤`,
      mentions: [sender]
    });

    return true;
  }

  if (warns >= 3) {
    user.warns = 0;
    user.mutedUntil = 0;
    save();

    if (isBotAdmin) {
      try {
        await sock.groupParticipantsUpdate(
          from, [sender], 'remove'
        );
      } catch {}

      await sock.sendMessage(from, {
        text: `🚨 @${sender.split('@')[0]} flooded 3 times - *KICKED!*
🌊 *Reason:* ${reason}
> *KRØNŌS AntiFlood* 👤`,
        mentions: [sender]
      });
    } else {
      await sock.sendMessage(from, {
        text: `🚨 @${sender.split('@')[0]} reached 3 flood warns! Make me admin to kick.
> *KRØNŌS AntiFlood* 👤`,
        mentions: [sender]
      });
    }

    return true;
  }

  return true;
}

module.exports = {
  name: "antiflood",
  aliases: ["noflood", "antispam2"],
  desc: "Block flood - KRØNŌS",
  category: "Group",
  groupOnly: true,

  checkAntiFlood,

  execute: async ({ from, reply, isAdmin, isOwner, args }) => {
    if (!isAdmin && !isOwner)
      return reply("❌ *Only Admins!* 👤");

    const action = (args[0] || "").toLowerCase();

    if (!action) {
      const st = db[from];

      return reply(`╭━─━─━─━─━─━─━─━─━─━─╮
┃ 👤 *KRØNŌS* 👤
┃ 🌊 *ANTIFLOOD STATUS*
╰━─━─━─━─━─━─━─━─━─━─╯

🌊 *Status:* ${st?.enabled ? "ON ✅" : "OFF ❌"}
⚙️ *Action:* ${(st?.action || "warn").toUpperCase()}

*What it blocks:*
• 4 msgs in 5 sec
• 7 msgs in 10 sec
• >1500 chars
• >20 emojis in one msg
• >80% CAPS
• aaaaaaaaaa (10 same char)
• >30 lines

*Punishment:*
1st Warn → 2nd Mute 60s → 3rd Kick

*Usage:*
.antiflood on - Turn ON
.antiflood off - Turn OFF
.antiflood warn/delete/kick/reset

> *KRØNŌS Protects This Group* 👤`);
    }

    if (action === "on") {
      db[from] = {
        enabled: true,
        action: db[from]?.action || "warn"
      };

      save();
      return reply(`🌊 *KRØNŌS ANTIFLOOD ON!* ✅
> *Flood protection enabled!* 👤`);
    }

    if (action === "off") {
      db[from] = {
        enabled: false,
        action: db[from]?.action || "warn"
      };

      save();
      return reply(`🌊 *KRØNŌS ANTIFLOOD OFF!* ❌`);
    }

    if (["warn", "delete", "kick"].includes(action)) {
      if (!db[from]) {
        db[from] = {
          enabled: true,
          action: "warn"
        };
      }

      db[from].action = action;
      db[from].enabled = true;

      save();

      return reply(`⚙️ *Action:* ${action.toUpperCase()} ✅
🌊 *KRØNŌS AntiFlood:* ON ✅`);
    }

    if (action === "reset") {
      for (let k in floodData) {
        if (k.startsWith(from + "_"))
          delete floodData[k];
      }

      save();
      return reply(`🔄 *KRØNŌS AntiFlood reset!*`);
    }

    return reply(
      "❌ Use: `.antiflood on/off/warn/delete/kick/reset`"
    );
  }
};
