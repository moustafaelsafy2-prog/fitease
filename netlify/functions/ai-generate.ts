import type { Handler } from '@netlify/functions'
import { z } from 'zod'

const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent'
const genSchema = z.object({ count: z.number().int().min(1).max(6).default(3) })

const mem = new Map<string, { ts: number, hits: number }>()

export const handler: Handler = async (event) => {
  const apiKey = process.env.GOOGLE_API_KEY
  if (!apiKey) return { statusCode: 500, body: 'Missing GOOGLE_API_KEY' }

  const ip = event.headers['x-nf-client-connection-ip'] || event.headers['client-ip'] || 'anon'
  const key = String(ip)
  const now = Date.now()
  const rec = mem.get(key) || { ts: now, hits: 0 }
  if (now - rec.ts > 60_000) { rec.ts = now; rec.hits = 0 }
  rec.hits += 1
  mem.set(key, rec)
  if (rec.hits > 20) return { statusCode: 429, body: 'Rate limit exceeded' }

  const isSwap = !!event.queryStringParameters?.swap
  let count = 3
  try {
    if (event.body && !isSwap) count = genSchema.parse(JSON.parse(event.body)).count
  } catch (e: any) {
    return { statusCode: 400, body: 'Invalid payload' }
  }

  try {
    const { createClient } = await import('@supabase/supabase-js')
    const supa = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
    const { data: settings } = await supa.from('site_settings').select('*').eq('id',1).single()
    const lang = settings?.ai_language || 'ar'
    const sys = settings?.ai_system_prompt || 'You are a helpful nutrition AI.'
    const diet = settings?.ai_default_diet || 'flexible'
    const temperature = Number(settings?.ai_temperature ?? 0.6)

    const swapId = event.queryStringParameters?.swap
    const prompt = swapId
      ? `${sys}\nSwap one ingredient in recipe ${swapId} with an equivalent macro alternative. Answer in ${lang}. Return JSON.`
      : `${sys}\nGenerate ${count} ${diet} diet-friendly recipes. Answer in ${lang}. Return JSON array with: id,title,calories,macros{protein,carbs,fat},ingredients[],instructions.`

    const res = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature, responseMimeType: 'application/json' } })
    })
    if (!res.ok) return { statusCode: res.status, body: await res.text() }
    const data = await res.json()
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '[]'

    try {
      await supa.from('generation_logs').insert({ payload: { isSwap, count, ip } })
    } catch {}

    return { statusCode: 200, body: text }
  } catch (e: any) {
    return { statusCode: 500, body: e?.message ?? 'AI error' }
  }
}
