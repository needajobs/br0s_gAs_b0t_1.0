const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent, // wajib untuk baca isi pesan
  ],
});

client.once('ready', () => {
  console.log(`Bot aktif sebagai ${client.user.tag}`);
});

client.on('messageCreate', (message) => {
  // Jangan balas pesan dari bot lain
  if (message.author.bot) return;

  if (message.content.toLowerCase() === 'gas' || message.content.toLowerCase().includes('valo') || message.content.toLowerCase().includes('dota') || message.content.toLowerCase().includes('mole') || message.content.toLowerCase().includes('mc') || message.content.toLowerCase().includes('mcgg') || message.content.toLowerCase().includes('roblox')) {
    message.reply('gas');
  }
  if (message.content.toLowerCase() === 'yo') {
    message.reply('pei');
  }
}


);

client.login('MTQ5NzI0OTk1NTYzNzc1NTkxNA.GbItiE.R3KoWaOkDZYlzt5F5rghI5tgdgzNVBiOTmzTH0');