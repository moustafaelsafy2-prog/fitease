import { useEffect, useState } from 'react'
import { listFavorites, toggleFavorite } from '@/lib/api'

type Fav = { id: string; recipe_id: string; title: string }

export default function Favorites(){
  const [items, setItems] = useState<Fav[]>([])
  const load = async ()=> setItems(await listFavorites())
  useEffect(()=>{ load() },[])
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">المفضلة</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {items.map(i=> (
          <div key={i.id} className="card flex items-center justify-between">
            <div>
              <p className="font-medium">{i.title}</p>
              <p className="text-xs text-gray-500">#{i.recipe_id}</p>
            </div>
            <button className="btn btn-outline" onClick={async()=>{ await toggleFavorite(i.recipe_id); load() }}>حذف</button>
          </div>
        ))}
      </div>
    </div>
  )
}
