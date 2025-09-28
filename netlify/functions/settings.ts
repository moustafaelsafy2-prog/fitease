import type { Handler } from '@netlify/functions'
import { createClient } from '@supabase/supabase-js'

export const handler: Handler = async (event) => {
  const SUPABASE_URL = process.env.SUPABASE_URL!
  const SERVICE_ROLE = process.env.SUPABASE_SERVICE_ROLE_KEY!
  const s = createClient(SUPABASE_URL, SERVICE_ROLE)

  if (event.httpMethod === 'GET'){
    const { data, error } = await s.from('site_settings').select('*').eq('id', 1).single()
    if (error) return { statusCode: 500, body: error.message }
    return { statusCode: 200, body: JSON.stringify(data) }
  }

  if (event.httpMethod === 'POST'){
    const auth = event.headers.authorization
    if (!auth?.startsWith('Bearer ')) return { statusCode: 401, body: 'Unauthorized' }
    const token = auth.slice(7)
    const adminCheck = await s.auth.getUser(token)
    const uid = adminCheck.data.user?.id
    if (!uid) return { statusCode: 401, body: 'Unauthorized' }
    const { data: prof } = await s.from('profiles').select('role').eq('id', uid).single()
    if (prof?.role !== 'admin') return { statusCode: 403, body: 'Forbidden' }

    const body = event.body ? JSON.parse(event.body) : {}
    body.updated_at = new Date().toISOString()
    const { data, error } = await s.from('site_settings').update(body).eq('id', 1).select().single()
    if (error) return { statusCode: 500, body: error.message }
    return { statusCode: 200, body: JSON.stringify(data) }
  }

  return { statusCode: 405, body: 'Method not allowed' }
}
