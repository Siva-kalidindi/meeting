import 'dotenv/config'
import express from 'express'
import { verifySignature, routeWebhook } from './webhook.js'
import { handleStateChange } from './handler.js'

const app = express()
app.use(express.json())

app.post('/', (req, res) => {
    // respond immediately — attendee retries if you take too long
    res.sendStatus(200)

    console.log('[webhook] raw body:', JSON.stringify(req.body, null, 2))

    try {
        verifySignature(req)
    } catch (err) {
        console.error('[webhook] signature failed:', err.message)
        return
    }

    const routed = routeWebhook(req.body)
    if (!routed) return

    if (routed.type === 'state_change') {
        handleStateChange(routed.botId, routed.data)
    }
})

app.get('/health', (req, res) => res.json({ status: 'ok' }))

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`[server] running on port ${PORT}`))