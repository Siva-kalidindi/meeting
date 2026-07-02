import axios from 'axios'

const client = axios.create({
    baseURL: 'https://app.attendee.dev/api/v1',
    headers: {
        'Authorization': `Token ${process.env.API_KEY}`,
        'Content-Type': 'application/json'
    }
})

export async function fetchFullTranscript(botId) {
    try {
        console.log(`[transcript] fetching for bot ${botId}...`)

        const response = await client.get(`/bots/${botId}/transcript`)
        const transcript = response.data

        console.log(`[transcript] got ${transcript.length} utterances`)
        console.log(`[transcript] first few lines:`)
        console.log(transcript)
        // transcript.slice(0, 3).forEach(u => {
        //     console.log(`  ${u.speaker_name}: ${(u.words || []).map(w => w.text).join(' ')}`)
        // })

        return transcript

    } catch (err) {
        console.error(`[transcript] failed to fetch:`, err.response?.data || err.message)
        throw err
    }
}