require('dotenv').config();
const { Client, GatewayIntentBits, ActivityType, EmbedBuilder } = require('discord.js');

const config = {
  botName: "Asteria",
  server: "Auroraside",
  creator: "D𝖊𝖙𝖙a.",
  prefix: "!",
  themeColor: "#00ff88",
  status: "oficial Auroraside bot"
};

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildPresences
  ]
});

client.once('ready', () => {
  console.log(`✨ ${config.botName} is shining over ${config.server}!`);

  const activities = [
    { name: `${config.server} Server`, type: ActivityType.Watching },
    { name: `🌌 ${config.status}`, type: ActivityType.Custom },
    { name: `!help | ${config.server}`, type: ActivityType.Listening }
  ];

  let i = 0;
  setInterval(() => {
    client.user.setActivity(activities[i].name, { type: activities[i].type });
    i = (i + 1) % activities.length;
  }, 15000);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot || !message.content.startsWith(config.prefix)) return;

  const args = message.content.slice(config.prefix.length).trim().split(/ +/);
  const command = args.shift().toLowerCase();

  if (command === 'stats') {
    const guild = message.guild;
    const embed = new EmbedBuilder()
      .setTitle(`🌌 ${config.server} Stats`)
      .setColor(config.themeColor)
      .setThumbnail(guild.iconURL({ dynamic: true }))
      .addFields(
        { name: '🤖 Bots', value: `${guild.members.cache.filter(m => m.user.bot).size}`, inline: true },
        { name: '👥 Total Members', value: `${guild.memberCount}`, inline: true },
        { name: '🟢 Online', value: `${guild.members.cache.filter(m => m.presence?.status === 'online').size}`, inline: true },
        { name: '🔊 In Voice', value: `${guild.members.cache.filter(m => m.voice.channel).size}`, inline: true }
      )
      .setFooter({ text: `Created by ${config.creator}` })
      .setTimestamp();

    message.reply({ embeds: [embed] });
  }

  if (command === 'help') {
    const embed = new EmbedBuilder()
      .setTitle(`✨ ${config.botName} — Command List`)
      .setDescription(`**${config.status}**\nServer: **${config.server}**\nCreator: **${config.creator}**`)
      .setColor(config.themeColor)
      .addFields(
        { name: '!stats', value: 'Lihat statistik server', inline: true },
        { name: '!play <url>', value: 'Putar musik', inline: true },
        { name: '!skip', value: 'Skip lagu', inline: true },
        { name: '!queue', value: 'Lihat antrian', inline: true },
        { name: '!stop', value: 'Hentikan musik', inline: true },
        { name: '!ping', value: 'Cek latency bot', inline: true }
      )
      .setFooter({ text: `🌌 ${config.botName} • ${config.server}` })
      .setTimestamp();

    message.reply({ embeds: [embed] });
  }

  if (command === 'ping') {
    const sent = await message.reply('🏓 Pinging...');
    sent.edit(`🏓 Pong! Latency: **${Date.now() - message.createdTimestamp}ms**`);
  }
});

client.login(process.env.TOKEN);
