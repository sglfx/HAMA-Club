require('dotenv').config();

const { Client, GatewayIntentBits, SlashCommandBuilder, Routes, REST, EmbedBuilder } = require('discord.js');

const TOKEN = process.env.TOKEN;
const CLIENT_ID = '1505328512045944842';

const client = new Client({
    intents: [GatewayIntentBits.Guilds]
});

client.once('clientReady', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on('interactionCreate', async interaction => {
    if (!interaction.isChatInputCommand()) return;

    if (interaction.commandName === 'rr') {
        const text = interaction.options.getString('text');

        const embed = new EmbedBuilder()
            .setTitle('🎮 RACKET RIVALS')
            .setDescription(text)
            .setColor('Blue')
            .setFooter({ text: 'Racket Rivals Updates' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    }
});

const commands = [
    new SlashCommandBuilder()
        .setName('rr')
        .setDescription('Kirim update Racket Rivals')
        .addStringOption(option =>
            option.setName('text')
                .setDescription('Isi update')
                .setRequired(true)
        )
].map(command => command.toJSON());

const rest = new REST({ version: '10' }).setToken(TOKEN);

(async () => {
    try {
        await rest.put(
            Routes.applicationCommands(CLIENT_ID),
            { body: commands }
        );
        console.log('Commands registered.');
    } catch (error) {
        console.error(error);
    }
})();

client.login(TOKEN);