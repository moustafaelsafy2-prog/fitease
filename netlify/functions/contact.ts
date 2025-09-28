import type { Handler } from '@netlify/functions'
import { createClient } from '@supabase/supabase-js'

export const handler: Handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method not allowed' }
  const SUPABASE_URL = process.env.SUPABASE_URL!
  const SERVICE_ROLE = process.env.SUPABASE_SERVICE_ROLE_KEY!
  const supabase = createClient(SUPABASE_URL, SERVICE_ROLE)
  const { email } = JSON.parse(event.body || '{}')
  if (!email) return { statusCode: 400, body: 'Email required' }
  const { error } = await supabase.from('contacts').insert({ email })
  if (error) return { statusCode: 500, body: error.message }
  return { statusCode: 200, body: 'OK' }
}
