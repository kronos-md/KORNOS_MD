// ▭▭▰▰▭▭▰▰▭▭▰▰▭▭
// KRØNŌS_MD - UPTIME COMMAND
// ⏳ God Of Time Edition V1
// ▭▭▰▰▭▭▰▰▭▭▰▰▭▭

module.exports = {
  name: "uptime",
  aliases: ["up", "runtime", "alive", "timeup"],
  desc: "Check how long KRØNŌS MD has controlled time",
  category: "General",
  ownerOnly: false,

  execute: async ({ reply }) => {
    const uptimeSec = process.uptime();

    const days = Math.floor(uptimeSec / 86400);
    const hours = Math.floor((uptimeSec % 86400) / 3600);
    const minutes = Math.floor((uptimeSec % 3600) / 60);
    const seconds = Math.floor(uptimeSec % 60);

    const pad = (n) => String(n).padStart(2, "0");

    let uptimeText = "";
    if (days > 0) uptimeText += `${days}d `;
    uptimeText += `${pad(hours)}h : ${pad(minutes)}m : ${pad(seconds)}s`;

    // Time status based on uptime
    let timeStatus = "⏳ TIME IS FLOWING";
    if (days >= 1) timeStatus = "👑 ETERNAL TIME LORD";
    else if (hours >= 5) timeStatus = "⚡ TIME FULLY BENT";
    else if (hours >= 1) timeStatus = "⏳ TIME BEND ACTIVE";
    else timeStatus = "🕰️ JUST WOKE UP";

    const txt = `╭━─━─━─━─━─━─━─━─━─━─╮
┃ 👑 *KRØNŌS MD* 👑
┃ ⏳ *UPTIME CHECK*
╰━─━─━─━─━─━─━─━─━─━─╯
╭─❖ *TIME CONTROLLED* ❖─╮
│
│ ⏱️ *Awake For:* ${uptimeText}
│ 📅 *Days:* ${days}
│ 🕐 *Hours:* ${hours}
│ 🕑 *Minutes:* ${minutes}
│ 🕒 *Seconds:* ${seconds}
│
╰─━━━━━━━━━━━━─╯
╭─❖ *TIME STATUS* ❖─╮
│
│ ${timeStatus}
│ 🟢 *Status:* ONLINE ✅
│ ⏳ *Bot:* KRØNŌS MD V1
│ 💎 *Power:* 100% CHARGED
│
╰─━━━━━━━━━━━━─╯
> *KRØNŌS NEVER SLEEPS!* ⏳👑`;

    return reply(txt);
  }
};
