import axios from 'axios'

const client = axios.create({
    baseURL: 'https://app.attendee.dev/api/v1',
    headers: {
        'Authorization': `Token ${process.env.API_KEY}`,
        'Content-Type': 'application/json'
    }
})

export async function createBot(meetingUrl, options = {}) {
    const body = {
        meeting_url: meetingUrl,
        bot_name: options.botName || 'Meeting Agent',
        automatic_leave_settings: {
            waiting_room_timeout_seconds: 300,
            only_participant_in_meeting_timeout_seconds: 30
        }
    }

    if (options.webhooks) {
        body.webhooks = options.webhooks
    }

    const response = await client.post('/bots', body)
    console.log(`[bot] created → ${response.data.id}`)
    return response.data
}

export async function getBotStatus(botId) {
    const response = await client.get(`/bots/${botId}`)
    return response.data
}

export async function leaveBot(botId) {
    const response = await client.post(`/bots/${botId}/leave`)
    console.log(`[bot] leaving → ${botId}`)
    return response.data
}