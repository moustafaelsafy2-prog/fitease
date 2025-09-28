import type { Handler } from '@netlify/functions'
import { createClient } from '@supabase/supabase-js'

export const handler: Handler = async () => {
  const SUPABASE_URL = process.env.SUPABASE_URL!
  const SERVICE_ROLE = process.env.SUPABASE_SERVICE_ROLE_KEY!
  const supabase = createClient(SUPABASE_URL, SERVICE_ROLE)

  const [{ count: users }, { count: recipes }, { count: generations }] = await Promise.all([
    supabase.from('profiles').select('*', { count: 'exact', head: true }),
    supabase.from('recipes').select('*', { count: 'exact', head: true }),
    supabase.from('generation_logs').select('*', { count: 'exact', head: true }),
  ])

  return { statusCode: 200, body: JSON.stringify({ users: users ?? 0, recipes: recipes ?? 0, generations: generations ?? 0 }) }
}
