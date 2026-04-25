import express from "express";
const app = express();

// Root endpoint (this fixes your 404)
app.get("/", (req, res) => {
  res.send("Bot is alive");
});

// IMPORTANT: use 0.0.0.0 and process.env.PORT for Replit
const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Web server running on port ${PORT}`);
});

const token = require('./.token');
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent, // wajib untuk baca isi pesan
  ],
});

const randomYo = [
  { content: 'tiati', files: ['./assets/img/yotiati.jpg'] },
  { content: 'peii', files: ['./assets/img/pei.jpg'] },
  { content: 'gas'}
];

const randomU = [
  'halo kak',
  'jun',
];

function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

client.once('ready', () => {
  console.log(`Bot aktif sebagai ${client.user.tag}`);
});

client.on('messageCreate', (message) => {
    // Jangan balas pesan dari bot lain
    if (message.author.bot) return;

    if (message.content.toLowerCase() === 'gas' || message.content.toLowerCase().includes('valo') || message.content.toLowerCase().includes('dota') || message.content.toLowerCase().includes('mole') || message.content.toLowerCase().includes('mc') || message.content.toLowerCase().includes('mcgg') || message.content.toLowerCase().includes('roblox')) {
      message.reply('gas');
    }
    if (message.content.toLowerCase().includes('yo')) {
      message.reply(getRandomItem(randomYo));
    }
    if (message.content.toLowerCase() === 'u') {
      message.reply(getRandomItem(randomU));
    }
    if (message.content.toLowerCase().includes('bros')) {
      message.reply({
        content: "Im Diamond 1",
        files: ['./assets/gif/bros-dm1.gif']
      });
    }
  }
);

client.login(token);