import { genSchema, swapSchema } from './validators'

export async function generateRecipes(payload: { count?: number }) {
  const body = genSchema.parse({ count: payload.count ?? 3 })
  const res = await fetch('/.netlify/functions/ai-generate', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
  if (!res.ok) throw new Error(await res.text())
  return await res.json()
}

export async function swapIngredient(id: string) {
  const q = swapSchema.parse({ id })
  const res = await fetch('/.netlify/functions/ai-generate?swap=' + encodeURIComponent(q.id))
  if (!res.ok) throw new Error(await res.text())
  return await res.json()
}

export async function listStats() {
  const res = await fetch('/.netlify/functions/stats')
  if (!res.ok) throw new Error(await res.text())
  return await res.json()
}

export async function listFavorites(){
  const r = await fetch('/.netlify/functions/favorites')
  if(!r.ok) throw new Error(await r.text())
  return await r.json()
}

export async function toggleFavorite(recipeId: string){
  const r = await fetch('/.netlify/functions/favorites', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ recipeId }) })
  if(!r.ok) throw new Error(await r.text())
  return await r.json()
}
