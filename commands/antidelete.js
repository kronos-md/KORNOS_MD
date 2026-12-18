
// ▭▭▰▰▭▭▰▰▭▭▰▰▭▭
// KRØNŌS - ANTIDELETE V2
// 👤 Text deletion alerts + admin notifications
// Place in commands/ folder
// ▭▭▰▰▭▭▰▰▭▭▰▭▭

const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, '../antidelete-db.json');
let db = {};

try {
  if (fs.existsSync(DB_FILE)) {
    db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  }
} catch {}

const save = () => {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
  } catch {}
};

if (!global.__kronosMsgCache) {
  global.__kronosMsgCache = new Map();
}

const cache = global.__kronosMsgCache;

// ===== SAVE MESSAGE =====
async function saveMessage(sock, m, from, sender) {
  const msg = m.message || {};

  const text =
    msg.conversation ||
    msg.extendedTextMessage?.text ||
    msg.imageMessage?.caption ||
    msg.videoMessage?.caption ||
    msg.documentMessage?.caption ||
    msg.audioMessage?.caption ||
    '';

  let type = 'text';

  if (msg.imageMessage) type = 'image';
  if (msg.videoMessage) type = 'video';
  if (msg.stickerMessage) type = 'sticker';
  if (msg.audioMessage) type = 'audio';
  if (msg.documentMessage) type = 'document';
  if (msg.contactMessage) type = 'contact';
  if (msg.locationMessage) type = 'location';
  if (msg.pollCreationMessage) type = 'poll';
  if (msg.viewOnceMessageV2 || msg.viewOnceMessage) {
    type = 'viewonce';
  }

  cache.set(m.key.id, {
    text,
    from,
    sender,
    type,
    time: Date.now(),
    key: m.key
  });

  if (cache.size > 500) {
    const first = cache.keys().next().value;
    cache.delete(first);
  }
}

// ===== CHECK DELETED MESSAGE =====
async function checkAntiDelete(sock, update, ownerJids = []) {
  if (update.update?.message !== null) return false;

  const cached = cache.get(update.key.id);
  if (!cached) return false;

  const { from, sender, type, text } = cached;

  const isOn =
    db.enabled === true ||
    (db[from] && db[from].enabled);

  if (!isOn) return false;
  if (sender === sock.user.id) return false;

  const time = new Date(cached.time).toLocaleTimeString();
  const tag = `@${sender.split('@')[0]}`;

  const header =
    `🗑️ *DELETED MESSAGE DETECTED!*\n\n` +
    `👤 *From:* ${tag}\n` +
    `⏰ *Sent at:* ${time}\n`;

  const alert =
    header +
    `📎 *Type:* ${type}\n` +
    `📝 *Text:* ${text || '[Media message — content not recovered]'}\n\n` +
    `> *KRØNŌS AntiDelete*`;

  try {
    await sock.sendMessage(from, {
      text: alert,
      mentions: [sender]
    });

    for (const owner of ownerJids) {
      if (owner === sender) continue;

      try {
        await sock.sendMessage(owner, {
          text:
            `🗑️ *Deleted message detected*\n\n` +
            `📍 *Chat:* ${from}\n` +
            `👤 *Sender:* ${tag}\n` +
            `📎 *Type:* ${type}\n` +
            `📝 *Text:* ${text || '[Media message]'}\n\n` +
            `> *KRØNŌS AntiDelete*`
        });
      } catch {}
    }
  } catch (e) {
    console.log('KRØNŌS AntiDelete error:', e.message);
  }

  return true;
}

module.exports = {
  name: "antidelete",
  aliases: ["nodel", "antidel", "ghostmsg"],
  desc: "Deleted message alerts - KRØNŌS V2",
  category: "Group",
  groupOnly: false,

  saveMessage,
  checkAntiDelete,

  execute: async ({ from, reply, isAdmin, isOwner, args }) => {
    const action = (args[0] || "").toLowerCase();

    if (!action) {
      const globalOn = db.enabled === true;
      const groupOn = db[from]?.enabled;

      return reply(
`╭━─━─━─━─━─━─━─━─━─━─╮
┃ ⚡ *KRØNŌS*
┃ 🗑️ *ANTIDELETE V2*
╰━─━─━─━─━─━─━─━─━─━─╯

🗑️ *Global:* ${globalOn ? "ON ✅" : "OFF ❌"}
🗑️ *This Group:* ${groupOn ? "ON ✅" : "OFF ❌"}
💾 *Cached:* ${cache.size} messages

*Features:*
✅ Text deletion alerts
✅ Sender identification
✅ Group settings
✅ Global settings
✅ Owner notifications
✅ Cache management

*Usage:*
.antidelete on
.antidelete off
.antidelete global on
.antidelete global off
.antidelete clear

> *KRØNŌS SYSTEM*`
      );
    }

    if (action === "on") {
      if (!db[from]) db[from] = {};
      db[from].enabled = true;
      save();

      return reply(
        `⚡ *KRØNŌS ANTIDELETE ON!* ✅`
      );
    }

    if (action === "off") {
      if (!db[from]) db[from] = {};
      db[from].enabled = false;
      save();

      return reply(
        `⚡ *KRØNŌS ANTIDELETE OFF!* ❌`
      );
    }

    if (action === "global") {
      if (!isOwner) {
        return reply("❌ *Only Owner!*");
      }

      const sub = (args[1] || "").toLowerCase();

      if (sub === "on") {
        db.enabled = true;
        save();
        return reply("⚡ *KRØNŌS GLOBAL ON!* ✅");
      }

      if (sub === "off") {
        db.enabled = false;
        save();
        return reply("⚡ *KRØNŌS GLOBAL OFF!* ❌");
      }

      return reply(
        "❌ Use: `.antidelete global on/off`"
      );
    }

    if (action === "clear") {
      cache.clear();
      return reply("🧹 *KRØNŌS CACHE CLEARED!*");
    }

    return reply(
      "❌ Use: `.antidelete on/off/global on/global off/clear`"
    );
  }
};
