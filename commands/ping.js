// ▭▭▰▰▭▭▰▰▭▭▰▰▭▭
// KRØNŌS_MD - PING COMMAND
// ⏳ God Of Time Edition V1 - Nobody has this
// ▭▭▰▰▭▭▰▰▭▭▰▰▭▭

module.exports = {
  name: "ping",
  aliases: ["p", "speed", "time", "kronos"],
  desc: "Check KRØNŌS MD speed & time power",
  category: "General",
  ownerOnly: false,

  execute: async ({ m, from, sender, number, isOwner, config, reply }) => {
    const start = Date.now();
    const sent = await reply("⏳ *Bending time...*");
    const speed = Date.now() - start;
    const msgSpeed = Date.now() - (m.messageTimestamp * 1000);

    // Time power based on speed
    let timePower = "⏳ TIME IS FLOWING";
    if (speed < 100) timePower = "👑 TIME LORD SPEED";
    else if (speed < 300) timePower = "⚡ TIME BEND RELEASED";
    else if (speed < 800) timePower = "⏳ SAND FALLING FAST";
    else timePower = "🕰️ TIME IS SLOW";

    const txt = `╭━─━─━─━─━─━─━─━─━─━─╮
┃ 👑 *KRØNŌS MD* 👑
┃ ⏳ *PONG!* - Time Responded
╰━─━─━─━─━─━─━─━─━─━─╯
╭─❖ *TIME SPEED* ❖─╮
│
│ ⚡ *Bot Speed:* ${speed}ms
│ 💬 *Message Speed:* ${msgSpeed}ms
│ ⏳ *Time Power:* ${timePower}
│
╰─━━━━━━━━━━━━─╯
╭─❖ *SESSION INFO* ❖─╮
│
│ 👤 *You:* @${sender.replace(/[^0-9]/g, "")}
│ 👑 *Time Lord:* ${number}
│ 🛡️ *Owner:* ${isOwner ? "YES ✅" : "NO ❌"}
│ ⚙️ *Mode:* ${config.mode.toUpperCase()}
│ 🔑 *Prefix:* ${config.prefix}
│ 🟢 *Status:* ONLINE ✅
│ ⏳ *Bot:* KRØNŌS MD V1
│
╰─━━━━━━━━━━━━─╯
> *TIME BOWS TO KRØNŌS!* ⏳👑`;

    try {
      const { sock } = arguments[0] || {};
      if (sock && sent?.key) {
        await sock.sendMessage(from, { delete: sent.key });
      }
    } catch {}

    return reply(txt);
  }
};
