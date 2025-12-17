const { Client } = require('discord.js-selfbot-v13');
const express = require('express');
const app = express();

const client = new Client({ checkUpdate: false });

// 1. Server bach Render/UptimeRobot ybqaw mconnectyin
app.get('/', (req, res) => {
    res.send('System Status: 100% Online and Stable');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`[+] Server is running on port ${PORT}`);
});

// 2. Ma3loumat dyal l-Server u l-Room
const SERVER_ID = '777271906486976512';
const CHANNEL_ID = '1450507102228578468';

// 3. System Anti-Crash (M-him bzaf bach l-bot maytffach)
process.on('unhandledRejection', (reason, promise) => {
    console.log('[!] Error Ignored:', reason);
});
process.on('uncaughtException', (err, origin) => {
    console.log('[!] Crash Prevented:', err);
});

// 4. Function dyal dkhoul l-Voice
async function joinVoice() {
    try {
        const guild = await client.guilds.fetch(SERVER_ID);
        const channel = await guild.channels.fetch(CHANNEL_ID);
        
        await client.voice.joinChannel(channel, {
            selfDeaf: true,
            selfMute: true,
            selfVideo: false
        });
        
        console.log(`[✔] Success: Connected to ${channel.name}`);
    } catch (err) {
        console.log(`[!] Connection error. Retrying in 15 seconds...`);
        setTimeout(joinVoice, 15000);
    }
}

// 5. Mli l-bot ykhdem
client.on('ready', () => {
    console.log(`-----------------------------------------`);
    console.log(`[+] Logged in as: ${client.user.tag}`);
    console.log(`-----------------------------------------`);
    
    // Check kul 30 tanya wach baqi f voice, ila khrj yrj3
    setInterval(() => {
        if (!client.voice.adapters.size) {
            console.log("[!] Bot is not in voice. Rejoining...");
            joinVoice();
        }
    }, 30000);

    joinVoice();
});

// 6. Login b l-Token (li ghadi t-7etto f Environment Variables)
const myToken = process.env.DISCORD_TOKEN;

if (!myToken) {
    console.error("[!] ERROR: DISCORD_TOKEN is missing in Environment Variables!");
} else {
    client.login(myToken).catch(err => {
        console.error("[!] LOGIN FAILED: Check your token or account status.");
    });
}
