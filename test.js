import 'dotenv/config'
import { createBot } from './bot.js'

const bot = await createBot('https://meet.google.com/rej-grih-bmh')
console.log(bot)