import type { Handler } from '@netlify/functions'
import { createClient } from '@supabase/supabase-js'

export const handler: Handler = async (event) => {
  const SUPABASE_URL = process.env.SUPABASE_URL!
  const SERVICE_ROLE = process.env.SUPABASE_SERVICE_ROLE_KEY!
  const supabase = createClient(SUPABASE_URL, SERVICE_ROLE)

  if (event.httpMethod === 'GET') {
    const { data, error } = await supabase.from('recipes').select('*').limit(50)
    if (error) return { statusCode: 500, body: error.message }
    return { statusCode: 200, body: JSON.stringify(data) }
  }

  if (event.httpMethod === 'POST') {
    const body = JSON.parse(event.body || '{}')
    const { data, error } = await supabase.from('recipes').insert(body).select().single()
    if (error) return { statusCode: 500, body: error.message }
    return { statusCode: 200, body: JSON.stringify(data) }
  }

  return { statusCode: 405, body: 'Method not allowed' }
}
