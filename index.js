const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: 'pad20.aternos.me',
  port: 25565,
  username: 'AFKBot'
})

bot.on('login', () => {
  console.log('ربات وارد سرور شد!')
})

bot.on('spawn', () => {
  console.log('ربات اسپاون شد!')
})

bot.on('error', (err) => {
  console.log(err)
})

bot.on('end', () => {
  console.log('اتصال ربات قطع شد.')
})