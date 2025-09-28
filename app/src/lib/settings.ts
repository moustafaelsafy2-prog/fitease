import { supabase } from './supabaseClient'

export type SiteSettings = {
  id: number
  logo_url?: string
  hero_image_url?: string
  brand_primary?: string
  brand_secondary?: string
  ai_system_prompt?: string
  ai_temperature?: number
  ai_language?: 'ar'|'en'
  ai_default_diet?: 'keto'|'lowcarb'|'lowcal'|'flexible'
  pricing?: any
  copy?: any
  features?: any
  updated_at?: string
}

export async function getSettings(): Promise<SiteSettings>{
  const res = await fetch('/.netlify/functions/settings')
  if(!res.ok) throw new Error(await res.text())
  return await res.json()
}

export async function updateSettings(patch: Partial<SiteSettings>){
  const { data: { session } } = await supabase.auth.getSession()
  const token = session?.access_token
  const res = await fetch('/.netlify/functions/settings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(patch)
  })
  if(!res.ok) throw new Error(await res.text())
  return await res.json()
}
