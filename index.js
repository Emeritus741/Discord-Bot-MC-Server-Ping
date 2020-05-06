const {Client, MessageEmbed} = require('discord.js')

const bot = new Client()

const ping = require('minecraft-server-util')

const token = 'NzA3MjQ4NjIzNjI4MzIwODE4.XrKDbg._XUGUk1Io6f21yg4x5zhwdhJZoA'

const PREFIX = '.'

bot.on('ready', () =>{
    console.log('Bot has come online.')
})

bot.on('message', message =>{

    let args = message.content.substring(PREFIX.length).split(' ')

    switch(args[0]){
        case 'status':
        ping('92.110.137.54', 25565, (error, response) =>{
                if (error) throw error
                const Embed = new MessageEmbed()
                .setTitle('Server Status')
                .addField('Server IP', response.host)
                .addField('Server Port', response.port)
                .addField('Server Version', response.version)
                .addField('Online Players', response.onlinePlayers)
                .addField('Max Players', response.maxPlayers)
                
                message.channel.send(Embed)
            })
        break
        case 'help':
            message.reply('Use the status command to check the Overworld Minecraft Server.')

    }

})

bot.login(process.env.token)