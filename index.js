const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: 'SUNUCU_IP_ADRESIN', // Buraya Aternos IP'sini yaz
  port: 25565,
  username: 'DeepSea_Guard',
  version: '1.20.1' 
})

bot.on('spawn', () => console.log('Birlik (Unity) aktif! Bot denize indi.'))
bot.on('error', (err) => console.log(err))
