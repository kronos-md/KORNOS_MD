
// ▭▭▰▰▭▭▰▰▭▭▰▰▭▭
// KRØNŌS - ANTICALL
// 👤 Real - Rejects Calls, Warns Caller, Blocks Spammer
// Just drop in commands/ folder, no Index.js edit
// ▭▭▰▰▭▭▰▰▭▭▰▰▭▭

const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, '../anticall-db.json');
const CALL_FILE = path.join(__dirname, '../anticall-calls.json');

let db = { enabled: true, action: 'reject' };
let calls = {};

try {
  if (fs.existsSync(DB_FILE))
    db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
} catch {}

try {
  if (fs.existsSync(CALL_FILE))
    calls = JSON.parse(fs.readFileSync(CALL_FILE, 'utf8'));
} catch {}

const save = () => {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
  } catch {}

  try {
    fs.writeFileSync(CALL_FILE, JSON.stringify(calls, null, 2));
  } catch {}
};

// AntiCall handler
async function checkAntiCall(sock, call, ownerJids = []) {
  if (!db.enabled) return false;
  if (call.status !== 'offer') return false;

  const caller = call.from;
  const callerNum = caller.split('@')[0];

  // Never block owner
  if (
    ownerJids.includes(caller) ||
    ownerJids.includes(callerNum)
  ) return false;

  const now = Date.now();

  if (!calls[caller]) {
    calls[caller] = {
      count: 0,
      lastCall: 0,
      blockedUntil: 0
    };
  }

  const user = calls[caller];

  // If blocked, reject without sending repeated warnings
  if (user.blockedUntil > now) {
    try {
      await sock.rejectCall(call.id, caller);
    } catch {}
    return true;
  }

  user.count = (user.count || 0) + 1;
  user.lastCall = now;
  save();

  const mode = db.action || 'reject';

  // Reject call
  try {
    await sock.rejectCall(call.id, caller);
  } catch {}

  // First warning
  if (user.count === 1) {
    await sock.sendMessage(caller, {
      text: `📵 *CALL REJECTED!* 👤

👤 *KRØNŌS* does not accept calls.
📝 Please chat only, don't call.
⚠️ *Warn:* 1/3
> *Next calls = Block*`
    }).catch(() => {});

    return true;
  }

  // Second warning
  if (user.count === 2) {
    await sock.sendMessage(caller, {
      text: `📵 *CALL REJECTED AGAIN!* 👤

⚠️ *Warn:* 2/3
🚨 One more call = You will be BLOCKED!
> *KRØNŌS AntiCall*`
    }).catch(() => {});

    return true;
  }

  // Third call
  if (user.count >= 3) {
    if (mode === 'block' || mode === 'reject') {
      try {
        await sock.updateBlockStatus(caller, 'block');
      } catch {}

      user.blockedUntil = now + 86400000;
      user.count = 0;
      save();

      // Notify owner
      for (const owner of ownerJids) {
        await sock.sendMessage(owner, {
          text: `🚨 *ANTICALL - User Blocked!* 👤

📵 *Caller:* @${callerNum}
📞 *Calls:* 3 times
🚫 *Action:* BLOCKED
⏰ *Time:* ${new Date().toLocaleString()}
> *KRØNŌS AntiCall*`
        }).catch(() => {});
      }
    } else if (mode === 'warn') {
      await sock.sendMessage(caller, {
        text: `📵 *CALL REJECTED!* 👤
⚠️ You keep calling. Please stop.
> *KRØNŌS AntiCall*`
      }).catch(() => {});
    }

    return true;
  }

  return true;
}

module.exports = {
  name: "anticall",
  aliases: ["nocall", "callblock"],
  desc: "Reject calls - KRØNŌS",
  category: "Owner",
  ownerOnly: false,

  checkAntiCall,

  execute: async ({ reply, isOwner, args }) => {

    // Only owner can change AntiCall
    if (!isOwner) {
      return reply(
        "❌ *Only Owner can change AntiCall!* 👤\n\n📵 *AntiCall is currently:* " +
        (db.enabled ? "ON ✅" : "OFF ❌")
      );
    }

    const action = (args[0] || "").toLowerCase();

    if (!action) {
      return reply(`╭━─━─━─━─━─━─━─━─━─━─╮
┃ 👤 *KRØNŌS* 👤
┃ 📵 *ANTICALL STATUS*
╰━─━─━─━─━─━─━─━─━─━─╯

📵 *Status:* ${db.enabled ? "ON ✅" : "OFF ❌"}
⚙️ *Action:* ${(db.action || "reject").toUpperCase()}
🚫 *Callers Recorded:* ${Object.keys(calls).length}

*What it does:*
• Rejects incoming calls
• 1st Call = Warn
• 2nd Call = Warn
• 3rd Call = BLOCK

*Usage:*
.anticall on - Turn ON
.anticall off - Turn OFF
.anticall reject - Reject + Block after 3
.anticall block - Reject + Block after 3
.anticall warn - Reject + Warn
.anticall list - See callers
.anticall reset - Clear callers
.anticall unblock 234xxx - Remove caller record

> *KRØNŌS Never Takes Calls* 👤`);
    }

    if (action === "on") {
      db.enabled = true;
      save();
      return reply(`📵 *KRØNŌS ANTICALL ON!* ✅`);
    }

    if (action === "off") {
      db.enabled = false;
      save();
      return reply(`📵 *KRØNŌS ANTICALL OFF!* ❌`);
    }

    if (["reject", "block", "warn"].includes(action)) {
      db.action = action;
      db.enabled = true;
      save();

      return reply(
        `⚙️ *Action:* ${action.toUpperCase()} ✅\n📵 *KRØNŌS AntiCall:* ON`
      );
    }

    if (action === "list") {
      if (Object.keys(calls).length === 0) {
        return reply("✅ *No callers yet*");
      }

      let txt = `📵 *KRØNŌS CALLERS:*\n\n`;

      for (const k in calls) {
        txt += `• @${k.split('@')[0]} - ${calls[k].count} calls\n`;
      }

      return reply(txt);
    }

    if (action === "reset") {
      calls = {};
      save();
      return reply(`🔄 *KRØNŌS AntiCall reset!*`);
    }

    if (action === "unblock" && args[1]) {
      const num =
        args[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net';

      delete calls[num];
      save();

      return reply(
        `✅ *Caller record removed:* @${args[1]}\nIf still blocked, unblock manually in WhatsApp.`
      );
    }

    return reply(
      "❌ Use: `.anticall on/off/reject/block/warn/list/reset/unblock`"
    );
  }
};
