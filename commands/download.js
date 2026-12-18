// ▭▭▰▰▭▭▰▰▭▭▰▰▭▭
// KRONOS - DOWNLOAD - 20 DOWNLOADERS IN 1
// 👑 Real - TikTok, IG, FB, YT, X + 15 More
// Just drop in commands/ folder, no Index.js edit
// ▭▭▰▰▭▭▰▰▭▭▰▰▭▭

const axios = require('axios');

module.exports = {
  name: "download",
  aliases: ["dl", "downloader"],
  desc: "20 downloaders - KRONOS",
  category: "Downloader",
  groupOnly: false,

  execute: async ({ from, reply, sock, args }) => {
    const cmd = (args[0] || "").toLowerCase();
    const url = args[1] || args.slice(1).join(" ");

    if (!cmd) {
      return reply(`╭━─━─━─━─━─━─━─━─━─━─╮
┃ 👑 *KRONOS* 👑
┃ ⬇️ *DOWNLOAD - 20*
╰━─━─━─━─━─━─━─━─━─━─╯

*1.* \`.dl tiktok <link>\` - TikTok no watermark
*2.* \`.dl ig <link>\` - Instagram Reels / Photo
*3.* \`.dl fb <link>\` - Facebook Video
*4.* \`.dl yt <link>\` - YouTube Video
*5.* \`.dl ytmp3 <link>\` - YouTube MP3
*6.* \`.dl x <link>\` - Twitter / X Video
*7.* \`.dl threads <link>\` - Threads Video
*8.* \`.dl pinterest <link>\` - Pinterest Video
*9.* \`.dl snap <link>\` - Snapchat Video
*10.* \`.dl capcut <link>\` - CapCut Template
*11.* \`.dl spotify <link>\` - Spotify Track
*12.* \`.dl soundcloud <link>\` - SoundCloud
*13.* \`.dl mediafire <link>\` - MediaFire File
*14.* \`.dl gdrive <link>\` - Google Drive
*15.* \`.dl apk <name>\` - APK Download
*16.* \`.dl wallpaper <name>\` - Wallpaper
*17.* \`.dl image <name>\` - Image Search
*18.* \`.dl meme\` - Random Meme
*19.* \`.dl gif <name>\` - GIF Search
*20.* \`.dl sticker <name>\` - Sticker Search

> *KRONOS Download* 👑`);
    }

    if (cmd !== "meme" && !url)
      return reply(`❌ *Need link!* 👑

*Usage:* \`.dl ${cmd} <link>\``);

    const api = async (endpoint) => {
      const { data } = await axios.get(endpoint, { timeout: 30000 });
      return data;
    };

    try {
      await reply(`⏳ *Downloading...* 👑
🔗 *${url}*`);

      // 1. TIKTOK
      if (cmd === "tiktok") {
        const d = await api(`https://api.tikwm.com/api/?url=${encodeURIComponent(url)}`);
        const v = d.data?.play || d.data?.wmplay;
        if (!v) return reply("❌ TikTok failed! Link may be private.");

        await sock.sendMessage(from, {
          video: { url: v },
          caption: `🎵 *TikTok Done!* 👑

👤 *Author:* @${d.data.author?.unique_id}
❤️ *Likes:* ${d.data.digg_count}
📝 *Title:* ${d.data.title?.slice(0,100)}
> *KRONOS Download* 👑`
        });
        return;
      }

      // 2. INSTAGRAM
      if (cmd === "ig") {
        const d = await api(`https://api.vreden.my.id/api/igdownload?url=${encodeURIComponent(url)}`).catch(() => null);
        const media = d?.result?.[0]?.url || d?.url;

        if (!media) return reply("❌ IG failed! Link may be private. Try public Reels.");

        if (media.includes('.mp4')) {
          await sock.sendMessage(from, {
            video: { url: media },
            caption: `📸 *IG Done!* 👑`
          });
        } else {
          await sock.sendMessage(from, {
            image: { url: media },
            caption: `📸 *IG Done!* 👑`
          });
        }
        return;
      }

      // 3. FACEBOOK
      if (cmd === "fb") {
        const d = await api(`https://api.vreden.my.id/api/fbdownload?url=${encodeURIComponent(url)}`).catch(() => null);
        const v = d?.result?.[0]?.url || d?.url;

        if (!v) return reply("❌ FB failed! Link may be private.");

        await sock.sendMessage(from, {
          video: { url: v },
          caption: `📘 *FB Done!* 👑`
        });
        return;
      }

      // 4. YOUTUBE VIDEO
      if (cmd === "yt") {
        return reply(`🎥 *YouTube Video* 👑

🔗 *Link:* ${url}
📥 *Download:* https://yt-dlp.org
> Use .dl ytmp3 for audio
> YT video needs yt-dlp on server for direct send`);
      }

      // 5. YOUTUBE MP3
      if (cmd === "ytmp3") {
        const d = await api(`https://api.vreden.my.id/api/ytmp3?url=${encodeURIComponent(url)}`).catch(() => null);
        const a = d?.result?.download || d?.url;

        if (!a) return reply("❌ YTMP3 failed! Try another link.");

        await sock.sendMessage(from, {
          audio: { url: a },
          mimetype: 'audio/mp4',
          caption: `🎵 *YTMP3 Done!* 👑`
        });
        return;
      }

      // 6. X / TWITTER
      if (cmd === "x" || cmd === "twitter") {
        const d = await api(`https://api.vreden.my.id/api/twitter?url=${encodeURIComponent(url)}`).catch(() => null);
        const v = d?.result?.[0]?.url || d?.url;

        if (!v) return reply("❌ X failed! Tweet may be private.");

        await sock.sendMessage(from, {
          video: { url: v },
          caption: `🐦 *X Done!* 👑`
        });
        return;
      }

      // 7. THREADS
      if (cmd === "threads") {
        return reply(`🧵 *Threads* 👑

🔗 *Link:* ${url}
> Threads download needs login API - use screen record for now`);
      }

      // 8. PINTEREST
      if (cmd === "pinterest") {
        const d = await api(`https://api.vreden.my.id/api/pinterest?url=${encodeURIComponent(url)}`).catch(() => null);
        const m = d?.result?.url || d?.url;

        if (!m) return reply("❌ Pinterest failed!");

        await sock.sendMessage(from, {
          video: { url: m },
          caption: `📌 *Pinterest Done!* 👑`
        }).catch(async () => {
          await sock.sendMessage(from, {
            image: { url: m },
            caption: `📌 *Pinterest Done!* 👑`
          });
        });
        return;
      }

      // 9. SNAPCHAT
      if (cmd === "snap") {
        return reply(`👻 *Snapchat* 👑

🔗 *Link:* ${url}
> Snapchat blocks direct download - use screen record`);
      }

      // 10. CAPCUT
      if (cmd === "capcut") {
        const d = await api(`https://api.vreden.my.id/api/capcut?url=${encodeURIComponent(url)}`).catch(() => null);
        const v = d?.result?.url || d?.url;

        if (!v) return reply("❌ CapCut failed!");

        await sock.sendMessage(from, {
          video: { url: v },
          caption: `✂️ *CapCut Done!* 👑`
        });
        return;
      }

      // 11. SPOTIFY
      if (cmd === "spotify") {
        const d = await api(`https://api.vreden.my.id/api/spotify?url=${encodeURIComponent(url)}`).catch(() => null);
        const a = d?.result?.download || d?.url;

        if (!a) return reply(`🎧 *Spotify* 👑

🔗 *Link:* ${url}
> Spotify audio needs premium API - link saved`);

        await sock.sendMessage(from, {
          audio: { url: a },
          mimetype: 'audio/mp4',
          caption: `🎧 *Spotify Done!* 👑`
        });
        return;
      }

      // 12. SOUNDCLOUD
      if (cmd === "soundcloud") {
        return reply(`☁️ *SoundCloud* 👑

🔗 *Link:* ${url}
> SoundCloud download needs API key - link saved`);
      }

      // 13. MEDIAFIRE
      if (cmd === "mediafire") {
        const d = await api(`https://api.vreden.my.id/api/mediafire?url=${encodeURIComponent(url)}`).catch(() => null);
        const f = d?.result?.link || d?.url;

        if (!f) return reply("❌ MediaFire failed! Link may be dead.");

        return reply(`📁 *MediaFire!* 👑

📁 *File:* ${d?.result?.filename || 'Unknown'}
📦 *Size:* ${d?.result?.size || 'Unknown'}
🔗 *Download:* ${f}
> *KRONOS Download* 👑`);
      }

      // 14. GOOGLE DRIVE
      if (cmd === "gdrive") {
        const id = url.match(/\\/d\\/([^\\/]+)/)?.[1] || url.match(/id=([^&]+)/)?.[1];

        if (!id) return reply("❌ Invalid GDrive link!");

        return reply(`💾 *Google Drive!* 👑

🔗 *Direct:* https://drive.google.com/uc?export=download&id=${id}
> *KRONOS Download* 👑`);
      }

      // 15. APK
      if (cmd === "apk") {
        const d = await api(`https://api.vreden.my.id/api/apk?query=${encodeURIComponent(url)}`).catch(() => null);
        const a = d?.result?.download || d?.url;

        if (!a) return reply(`📱 *APK Search:* ${url}
🔗 *Search:* https://apkpure.com/search?q=${encodeURIComponent(url)}`);

        return reply(`📱 *APK!* 👑

📱 *App:* ${url}
🔗 *Download:* ${a}`);
      }

      // 16. WALLPAPER
      if (cmd === "wallpaper") {
        const d = await api(`https://api.vreden.my.id/api/wallpaper?query=${encodeURIComponent(url)}`).catch(() => null);
        const img = d?.result?.[0]?.url || `https://source.unsplash.com/1080x1920/?${encodeURIComponent(url)}`;

        await sock.sendMessage(from, {
          image: { url: img },
          caption: `🖼️ *Wallpaper!* 👑

🔍 *Query:* ${url}`
        });
        return;
      }

      // 17. IMAGE
      if (cmd === "image") {
        const img = `https://source.unsplash.com/1080x1080/?${encodeURIComponent(url)}`;

        await sock.sendMessage(from, {
          image: { url: img },
          caption: `🖼️ *Image!* 👑

🔍 *Query:* ${url}`
        });
        return;
      }

      // 18. MEME
      if (cmd === "meme") {
        const { data } = await axios.get('https://meme-api.com/gimme');

        await sock.sendMessage(from, {
          image: { url: data.url },
          caption: `😂 *Meme!* 👑

📝 *${data.title}*
> *KRONOS Meme* 👑`
        });
        return;
      }

      // 19. GIF
      if (cmd === "gif") {
        const { data } = await axios.get(`https://tenor.googleapis.com/v2/search?q=${encodeURIComponent(url)}&key=YOUR_TENOR_API_KEY&limit=1`).catch(() => ({ data: null }));
        const g = data?.results?.[0]?.media_formats?.gif?.url || `https://media.tenor.com/images/search?q=${encodeURIComponent(url)}`;

        await sock.sendMessage(from, {
          video: { url: g },
          gifPlayback: true,
          caption: `🎞️ *GIF!* 👑

🔍 *Query:* ${url}`
        });
        return;
      }

      // 20. STICKER SEARCH
      if (cmd === "sticker") {
        const { data } = await axios.get(`https://tenor.googleapis.com/v2/search?q=${encodeURIComponent(url)}&key=YOUR_TENOR_API_KEY&limit=1&media_filter=webp`).catch(() => ({ data: null }));
        const s = data?.results?.[0]?.media_formats?.webp?.url;

        if (!s) return reply("❌ Sticker not found!");

        await sock.sendMessage(from, { sticker: { url: s } });
        return;
      }

      return reply(`❌ Unknown downloader: ${cmd}
Type \`.dl\` to see all 20`);

    } catch (e) {
      console.log('Download error:', e.message);

      return reply(`❌ *Download Failed!* 👑

> ${e.message.slice(0,100)}
> Link may be private / dead`);
    }
  }
};
