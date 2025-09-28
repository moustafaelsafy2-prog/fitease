import type { Handler } from '@netlify/functions'
import { createClient } from '@supabase/supabase-js'

export const handler: Handler = async (event) => {
  const SUPABASE_URL = process.env.SUPABASE_URL!
  const SERVICE_ROLE = process.env.SUPABASE_SERVICE_ROLE_KEY!
  const supa = createClient(SUPABASE_URL, SERVICE_ROLE)

  const auth = event.headers.authorization
  let userId: string | null = null
  if (auth?.startsWith('Bearer ')){
    try { const token = auth.slice(7); const { data } = await (supa.auth as any).getUser(token); userId = data?.user?.id ?? null } catch {}
  }

  if (event.httpMethod === 'GET'){
    if(!userId) return { statusCode: 401, body: 'Unauthorized' }
    const { data, error } = await supa.rpc('list_favorites_with_titles', { uid: userId })
    if (error) return { statusCode: 500, body: error.message }
    return { statusCode: 200, body: JSON.stringify(data) }
  }

  if (event.httpMethod === 'POST'){
    if(!userId) return { statusCode: 401, body: 'Unauthorized' }
    const { recipeId } = JSON.parse(event.body||'{}')
    if(!recipeId) return { statusCode: 400, body: 'recipeId required' }
    const { data: existing } = await supa.from('favorites').select('id').eq('user_id', userId).eq('recipe_id', recipeId).maybeSingle()
    if (existing){
      await supa.from('favorites').delete().eq('id', existing.id)
      return { statusCode: 200, body: JSON.stringify({ ok: true, removed: true }) }
    } else {
      await supa.from('favorites').insert({ user_id: userId, recipe_id: recipeId })
      return { statusCode: 200, body: JSON.stringify({ ok: true, added: true }) }
    }
  }

  return { statusCode: 405, body: 'Method not allowed' }
}
