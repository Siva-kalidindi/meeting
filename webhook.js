import crypto from 'crypto'

export function verifySignature(req) {
  const secret = process.env.ATTENDEE_WEBHOOK_SECRET
  if (!secret) throw new Error('ATTENDEE_WEBHOOK_SECRET not set in .env')

  const signatureFromHeader = req.headers['x-webhook-signature']
  if (!signatureFromHeader) throw new Error('Missing X-Webhook-Signature header')

  // Attendee requires keys sorted alphabetically before signing
  const canonical = JSON.stringify(sortKeys(req.body))
  const secretBuf = Buffer.from(secret, 'base64')
  const expected = crypto
    .createHmac('sha256', secretBuf)
    .update(canonical, 'utf8')
    .digest('base64')

  // timingSafeEqual prevents timing attacks
  const match = crypto.timingSafeEqual(
    Buffer.from(expected, 'utf8'),
    Buffer.from(signatureFromHeader, 'utf8')
  )

  if (!match) throw new Error('Invalid webhook signature')
  return true
}

function sortKeys(value) {
  if (Array.isArray(value)) return value.map(sortKeys)
  if (value && typeof value === 'object') {
    return Object.keys(value).sort().reduce((acc, k) => {
      acc[k] = sortKeys(value[k])
      return acc
    }, {})
  }
  return value
}

export function routeWebhook(payload) {
  const { trigger, bot_id, data } = payload

  console.log(payload)

  console.log(`[webhook] ${trigger} → bot ${bot_id}`)

  if (trigger === 'bot.state_change') return { type: 'state_change', botId: bot_id, data }
  if (trigger === 'transcript.update') return { type: 'transcript_update', botId: bot_id, data }

  console.log(`[webhook] unknown trigger: ${trigger}`)
  return null
}