import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function FileUpload({ label, onUploaded, pathPrefix = 'branding' }:{ label: string; onUploaded: (url:string)=>void; pathPrefix?: string }){
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string|null>(null)

  async function onChange(e: React.ChangeEvent<HTMLInputElement>){
    const file = e.target.files?.[0]
    if(!file) return
    setLoading(true); setError(null)
    const ext = file.name.split('.').pop()
    const filePath = `${pathPrefix}/${Date.now()}.${ext}`
    const { error } = await supabase.storage.from('assets').upload(filePath, file, { upsert: true, cacheControl: '3600' })
    setLoading(false)
    if (error) return setError(error.message)
    const { data } = supabase.storage.from('assets').getPublicUrl(filePath)
    onUploaded(data.publicUrl)
  }

  return (
    <div className="space-y-1">
      <label className="label">{label}</label>
      <input type="file" accept="image/*" onChange={onChange} className="block" />
      {loading && <p className="text-xs text-gray-500">جاري الرفع…</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  )
}
