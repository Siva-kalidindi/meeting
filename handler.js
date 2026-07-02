import { fetchFullTranscript } from './transcript.js'

export function handleStateChange(botId, data) {
    const state = data.new_state
    const event = data.event_type

    console.log(`[state] ${data.old_state} → ${state}`)

    switch (state) {
        case 'joining':
            console.log(`[state] bot is joining...`)
            break

        case 'joined_recording':
            console.log(`[state] bot joined and recording ✓`)
            break

        case 'ended':
            if (event === 'post_processing_completed') {
                console.log(`[state] meeting done, fetching transcript...`)
                fetchFullTranscript(botId).then(t => {
                    console.log(`[transcript] received ${t.length} utterances`)
                }).catch(err => {
                    console.error('[transcript] error:', err.message)
                })
            }
            break

        case 'fatal_error':
            console.error(`[state] bot error on ${botId}`, data)
            break
        default:
            console.log(`[state] unknown state: ${state}`)
    }
}