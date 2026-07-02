import 'dotenv/config'
import { fetchFullTranscript } from './transcript.js'

const botId = 'RvDgkqk6sUlm2Wo6'
const transcript = await fetchFullTranscript(botId)
console.log(JSON.stringify(transcript, null, 2))