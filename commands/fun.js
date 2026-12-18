// ▭▭▰▰▭▭▰▰▭▭▰▰▭▭
// KRONOS - FUN - 30 COMMANDS IN 1
// 👤 Real - Games, Jokes, Love, Roast + More
// Just drop in commands/ folder, no Index.js edit
// ▭▭▰▰▭▭▰▰▭▭▰▰▭▭

const axios = require('axios');

module.exports = {
  name: "fun",
  aliases: ["f", "games"],
  desc: "30 fun commands - KRONOS",
  category: "Fun",
  groupOnly: false,

  execute: async ({ from, reply, sock, args, sender }) => {
    const cmd = (args[0] || "").toLowerCase();
    const rest = args.slice(1).join(" ");
    const tag = `@${sender.split('@')[0]}`;

    if (!cmd) {
      return reply(`╭━─━─━─━─━─━─━─━─━─━─╮\n┃ 👤 *KRONOS* 👤\n┃ 😂 *FUN - 30*\n╰━─━─━─━─━─━─━─━─━─━╯\n\n*1.* \`.fun joke\` - Random joke\n*2.* \`.fun roast @user\` - Roast someone\n*3.* \`.fun compliment @user\` - Compliment\n*4.* \`.fun love @user\` - Love %\n*5.* \`.fun ship @user @user\` - Ship %\n*6.* \`.fun gay @user\` - Gay %\n*7.* \`.fun dumb @user\` - Dumb %\n*8.* \`.fun smart @user\` - Smart %\n*9.* \`.fun beautiful @user\` - Beauty %\n*10.* \`.fun coinflip\` - Heads/Tails\n*11.* \`.fun dice\` - Roll dice\n*12.* \`.fun 8ball <q>\` - Magic 8ball\n*13.* \`.fun truth\` - Truth question\n*14.* \`.fun dare\` - Dare challenge\n*15.* \`.fun riddle\` - Riddle\n*16.* \`.fun fact\` - Random fact\n*17.* \`.fun quote\` - Quote\n*18.* \`.fun pickup\` - Pickup line\n*19.* \`.fun meme\` - Meme\n*20.* \`.fun emoji <text>\` - Emoji art\n*21.* \`.fun hack @user\` - Fake hack\n*22.* \`.fun kill @user\` - Fake kill\n*23.* \`.fun slap @user\` - Slap\n*24.* \`.fun hug @user\` - Hug\n*25.* \`.fun kiss @user\` - Kiss\n*26.* \`.fun punch @user\` - Punch\n*27.* \`.fun rps rock\` - Rock Paper Scissors\n*28.* \`.fun guess <1-10>\` - Guess number\n*29.* \`.fun rate @user\` - Rate user\n*30.* \`.fun how <thing>\` - How %\n\n> *KRONOS Fun* 👤`);
    }

    const rand = (arr) => arr[Math.floor(Math.random()*arr.length)];
    const pct = () => Math.floor(Math.random()*101);
    const getTarget = () => {
      const mentioned = rest.match(/@(\d+)/);
      return mentioned ? `@${mentioned[1]}` : tag;
    };

    try {
      // 1. JOKE
      if (cmd === "joke") {
        const { data } = await axios.get('https://official-joke-api.appspot.com/random_joke').catch(()=>({data:{setup:'Why did the bot cross the road?',punchline:'To get to the other group!'}}));
        return reply(`😂 *Joke!* 👤\n\n😂 *${data.setup}*\n😂 *${data.punchline}*`);
      }
      // 2. ROAST
      if (cmd === "roast") {
        const t = getTarget();
        const roasts = [
          `You're so slow, you make a turtle look like Usain Bolt 🐢`,
          `Your brain is like WiFi in this group - weak and always disconnecting 📶`,
          `If dumb was a job, you'd be CEO 😂`,
          `You have the personality of a broken charger 🔌`,
          `Even Google can't find your brain 🧠❌`,
          `You're the reason why instructions have pictures 📖`
        ];
        return reply(`🔥 *ROAST!* 👤\n\n${t} ${rand(roasts)}`, { mentions: [sender] });
      }
      // 3. COMPLIMENT
      if (cmd === "compliment") {
        const t = getTarget();
        const comps = [`You're smarter than you look 😎`, `You have the best vibes in this group ✨`, `You're the reason this group is fun 🎉`, `Your smile can fix a bad day 😊`, `You're a legend, no cap 👑`];
        return reply(`❤️ *Compliment!* 👤\n\n${t} ${rand(comps)}`);
      }
      // 4-9. PERCENTAGES
      if (["love","ship","gay","dumb","smart","beautiful"].includes(cmd)) {
        const t = getTarget();
        const p = pct();
        const bar = '█'.repeat(Math.floor(p/10)) + '░'.repeat(10-Math.floor(p/10));
        const label = { love:'❤️ Love', ship:'💘 Ship', gay:'🌈 Gay', dumb:'🧠 Dumb', smart:'🧠 Smart', beautiful:'😍 Beautiful' }[cmd];
        return reply(`${label}! 👤\n\n👤 *User:* ${t}\n📊 *${label}:* ${p}%\n${bar}\n${p>80?'🔥 Wow!':p>50?'👍 Not bad':'😂 Low!'}`);
      }
      // 10. COINFLIP
      if (cmd === "coinflip" || cmd === "flip") {
        const r = rand(['Heads 🪙','Tails 🪙']);
        return reply(`🪙 *CoinFlip!* 👤\n\n🪙 *Result:* ${r}`);
      }
      // 11. DICE
      if (cmd === "dice") {
        const d1 = Math.floor(Math.random()*6)+1, d2 = Math.floor(Math.random()*6)+1;
        return reply(`🎲 *Dice!* 👤\n\n🎲 *Dice 1:* ${d1}\n🎲 *Dice 2:* ${d2}\n🎲 *Total:* ${d1+d2}`);
      }
      // 12. 8BALL
      if (cmd === "8ball") {
        if (!rest) return reply("❌ Usage: \`.fun 8ball Will I pass?\`");
        const ans = rand(['Yes ✅','No ❌','Maybe 🤔','Definitely 💯','Ask again later 🔮','No chance 😂','100% Yes! 🔥','I doubt it 🤨']);
        return reply(`🎱 *8Ball!* 👤\n\n❓ *Q:* ${rest}\n🎱 *A:* ${ans}`);
      }
      // 13. TRUTH
      if (cmd === "truth") {
        const truths = [`What's your biggest secret? 🤫`,`Who is your crush in this group? 👀`,`Have you ever lied to your parents? 😂`,`What's the most embarrassing thing you did? 🙈`,`Who do you stalk on WhatsApp? 📱`];
        return reply(`🤫 *TRUTH!* 👤\n\n🤫 *${rand(truths)}*`);
      }
      // 14. DARE
      if (cmd === "dare") {
        const dares = [`Send "I love you" to the last person you chatted 😂`,`Change your DP to a funny pic for 1 hour 😆`,`Text your crush "Hi" right now 👀`,`Do 10 pushups and send video 💪`,`Sing a song and send voice note 🎤`];
        return reply(`😈 *DARE!* 👤\n\n😈 *${rand(dares)}*`);
      }
      // 15. RIDDLE
      if (cmd === "riddle") {
        const riddles = [
          `What has keys but can't open locks? 🎹\n*Answer: Piano*`,
          `What gets wetter the more it dries? � towels\n*Answer: Towel*`,
          `What has a face and two hands but no arms? 🕐\n*Answer: Clock*`,
          `What comes once in a minute, twice in a moment, but never in a thousand years? ⏰\n*Answer: Letter M*`
        ];
        return reply(`🧩 *Riddle!* 👤\n\n🧩 *${rand(riddles)}*`);
      }
      // 16. FACT
      if (cmd === "fact") {
        const { data } = await axios.get('https://uselessfacts.jsph.pl/api/v2/facts/random').catch(()=>({data:{text:'Honey never spoils! 🍯'}}));
        return reply(`🧠 *Fact!* 👤\n\n🧠 *${data.text}*`);
      }
      // 17. QUOTE
      if (cmd === "quote") {
        const { data } = await axios.get('https://api.quotable.io/random').catch(()=>({data:{content:'Stay faceless, stay dangerous.',author:'FACELESS'}}));
        return reply(`💬 *Quote!* 👤\n\n💬 *"${data.content}"*\n✍️ *-${data.author}*`);
      }
      // 18. PICKUP
      if (cmd === "pickup") {
        const lines = [`Are you WiFi? Cause I'm feeling the connection 📶❤️`,`Are you Google? Cause you have everything I'm searching for 🔍`,`Do you have a map? I keep getting lost in your eyes 🗺️👀`,`Are you a magician? Cause whenever I look at you, everyone else disappears ✨`];
        return reply(`💘 *Pickup Line!* 👤\n\n💘 *${rand(lines)}*`);
      }
      // 19. MEME
      if (cmd === "meme") {
        const { data } = await axios.get('https://meme-api.com/gimme');
        await sock.sendMessage(from, { image: { url: data.url }, caption: `😂 *Meme!* 👤\n\n📝 *${data.title}*` });
        return;
      }
      // 20. EMOJI
      if (cmd === "emoji") {
        if (!rest) return reply("❌ Usage: \`.fun emoji Hello\`");
        const map = { a:'🅰️',b:'🅱️',c:'©️',e:'📧',h:'♓',i:'ℹ️',m:'Ⓜ️',o:'🅾️',p:'🅿️',s:'💲',t:'✝️',u:'⛎',x:'❌',y:'💛' };
        const art = rest.toLowerCase().split('').map(c=>map[c]||c).join(' ');
        return reply(`😀 *Emoji Art!* 👤\n\n${art}`);
      }
      // 21. HACK
      if (cmd === "hack") {
        const t = getTarget();
        await reply(`💻 *Hacking ${t}...* 👤\n\n⏳ Getting IP...`);
        await new Promise(r=>setTimeout(r,1000));
        return reply(`💻 *Hacked!* 👤\n\n👤 *Target:* ${t}\n🌐 *IP:* 192.168.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}\n📱 *Phone:* Hacked 😂\n💰 *Bank:* $0.00\n\n> *Just kidding! Fake hack 😂*`);
      }
      // 22. KILL
      if (cmd === "kill") {
        const t = getTarget();
        return reply(`🔪 *Kill!* 👤\n\n${tag} killed ${t} with a 🔪\n\n> *RIP ${t} 😂*`);
      }
      // 23-26. SLAP/HUG/KISS/PUNCH
      if (["slap","hug","kiss","punch"].includes(cmd)) {
        const t = getTarget();
        const emoji = { slap:'👋', hug:'🤗', kiss:'😘', punch:'👊' }[cmd];
        return reply(`${emoji} *${cmd.toUpperCase()}!* 👤\n\n${tag} ${cmd}ed ${t} ${emoji}`);
      }
      // 27. RPS
      if (cmd === "rps") {
        const user = rest.toLowerCase();
        if (!["rock","paper","scissors"].includes(user)) return reply("❌ Usage: \`.fun rps rock/paper/scissors\`");
        const bot = rand(['rock','paper','scissors']);
        let res = user===bot?'Draw 🤝':(user==='rock'&&bot==='scissors')||(user==='paper'&&bot==='rock')||(user==='scissors'&&bot==='paper')?'You Win! 🎉':'Bot Wins! 🤖';
        return reply(`✂️ *RPS!* 👤\n\n👤 *You:* ${user}\n🤖 *Bot:* ${bot}\n🏆 *Result:* ${res}`);
      }
      // 28. GUESS
      if (cmd === "guess") {
        const num = Math.floor(Math.random()*10)+1;
        const guess = parseInt(rest);
        if (!guess) return reply("❌ Usage: \`.fun guess 5\` (1-10)");
        return reply(`🎲 *Guess!* 👤\n\n🎲 *Your Guess:* ${guess}\n🎲 *Bot Number:* ${num}\n${guess===num?'🎉 *YOU WIN!*':'😂 *Wrong! Try again*'}`);
      }
      // 29. RATE
      if (cmd === "rate") {
        const t = getTarget();
        return reply(`⭐ *Rate!* 👤\n\n👤 *User:* ${t}\n⭐ *Rating:* ${pct()}/100\n${rand(['Legend 👑','Cool 😎','Mid 😐','Try harder 😂'])}`);
      }
      // 30. HOW
      if (cmd === "how") {
        if (!rest) return reply("❌ Usage: \`.fun how handsome\`");
        return reply(`📊 *How ${rest}?* 👤\n\n👤 *User:* ${tag}\n📊 *${rest}:* ${pct()}%\n${'█'.repeat(5)}`);
      }

      return reply(`❌ Unknown fun cmd: ${cmd}\nType \`.fun\` to see all 30`);
    } catch (e) {
      return reply(`❌ *Fun Failed!* 👤\n\n> ${e.message.slice(0,100)}`);
    }
  }
};
