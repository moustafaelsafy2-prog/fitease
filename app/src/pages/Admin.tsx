import { useEffect, useState } from 'react'
import { getSettings, updateSettings } from '@/lib/settings'
import FileUpload from '@/components/FileUpload'

export default function Admin(){
  const [tab, setTab] = useState<'branding'|'ai'|'content'|'pricing'|'features'|'data'>('branding')
  const [saving, setSaving] = useState(false)
  const [s, setS] = useState<any>(null)

  useEffect(()=>{ (async()=> setS(await getSettings()))() },[])

  async function save(patch: any){
    setSaving(true)
    try{ const u = await updateSettings(patch); setS(u) } finally { setSaving(false) }
  }

  if(!s) return <p>جارٍ التحميل…</p>

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">الإعدادات</h1>
      <div className="flex gap-2 flex-wrap">
        {(['branding','ai','content','pricing','features','data'] as const).map(t=> (
          <button key={t} className={`btn ${tab===t? 'btn-primary' : 'btn-outline'}`} onClick={()=>setTab(t)}>{t}</button>
        ))}
      </div>

      {tab==='branding' && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card space-y-3">
            <h3 className="text-lg font-semibold">الهوية البصرية</h3>
            <FileUpload label="رفع الشعار" onUploaded={(url)=> save({ logo_url: url })} />
            <FileUpload label="صورة الغلاف" onUploaded={(url)=> save({ hero_image_url: url })} />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">اللون الأساسي</label>
                <input className="input" value={s.brand_primary||''} onChange={e=> setS({...s, brand_primary: e.target.value})} onBlur={()=> save({ brand_primary: s.brand_primary })} />
              </div>
              <div>
                <label className="label">اللون الثانوي</label>
                <input className="input" value={s.brand_secondary||''} onChange={e=> setS({...s, brand_secondary: e.target.value})} onBlur={()=> save({ brand_secondary: s.brand_secondary })} />
              </div>
            </div>
          </div>
          <div className="card">
            <p className="label">معاينة</p>
            <div className="flex items-center gap-3">
              {s.logo_url && <img src={s.logo_url} alt="logo" className="h-12 rounded-xl" />}
              <div>
                <p className="font-bold" style={{color:s.brand_primary}}>FitEase 360</p>
                <p className="text-sm text-gray-500">ألوانك: {s.brand_primary} / {s.brand_secondary}</p>
              </div>
            </div>
            {s.hero_image_url && <img src={s.hero_image_url} alt="hero" className="mt-4 rounded-2xl" />}
          </div>
        </div>
      )}

      {tab==='ai' && (
        <div className="card space-y-3">
          <h3 className="text-lg font-semibold">توجيهات الذكاء الاصطناعي</h3>
          <label className="label">System Prompt</label>
          <textarea className="input min-h-[140px]" value={s.ai_system_prompt||''} onChange={e=> setS({...s, ai_system_prompt: e.target.value})} onBlur={()=> save({ ai_system_prompt: s.ai_system_prompt })} />
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="label">Temperature</label>
              <input type="number" step={0.1} min={0} max={1} className="input" value={s.ai_temperature??0.6} onChange={e=> setS({...s, ai_temperature: Number(e.target.value)})} onBlur={()=> save({ ai_temperature: s.ai_temperature })} />
            </div>
            <div>
              <label className="label">Language</label>
              <select className="input" value={s.ai_language||'ar'} onChange={e=>{ const v=e.target.value; setS({...s, ai_language:v}); save({ ai_language: v }) }}>
                <option value="ar">العربية</option>
                <option value="en">English</option>
              </select>
            </div>
            <div>
              <label className="label">Default Diet</label>
              <select className="input" value={s.ai_default_diet||'flexible'} onChange={e=>{ const v=e.target.value; setS({...s, ai_default_diet:v}); save({ ai_default_diet: v }) }}>
                <option value="keto">Keto</option>
                <option value="lowcarb">Low Carb</option>
                <option value="lowcal">Low Cal</option>
                <option value="flexible">Flexible</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {tab==='content' && (
        <div className="card space-y-3">
          <h3 className="text-lg font-semibold">النصوص</h3>
          <label className="label">التنويه</label>
          <input className="input" value={s.copy?.disclaimer||''} onChange={e=> setS({ ...s, copy: { ...(s.copy||{}), disclaimer: e.target.value } })} onBlur={()=> save({ copy: s.copy })} />
        </div>
      )}

      {tab==='pricing' && (
        <div className="card space-y-3">
          <h3 className="text-lg font-semibold">التسعير</h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Free: وصفات يومية</label>
              <input className="input" type="number" value={s.pricing?.free?.dailyRecipes??3}
                     onChange={e=> setS({ ...s, pricing: { ...(s.pricing||{}), free: { ...(s.pricing?.free||{}), dailyRecipes: Number(e.target.value) } } })}
                     onBlur={()=> save({ pricing: s.pricing })} />
            </div>
            <div>
              <label className="label">Pro: أيام التجربة</label>
              <input className="input" type="number" value={s.pricing?.pro?.trialDays??7}
                     onChange={e=> setS({ ...s, pricing: { ...(s.pricing||{}), pro: { ...(s.pricing?.pro||{}), trialDays: Number(e.target.value) } } })}
                     onBlur={()=> save({ pricing: s.pricing })} />
            </div>
          </div>
        </div>
      )}

      {tab==='features' && (
        <div className="card space-y-3">
          <h3 className="text-lg font-semibold">ميزات</h3>
          {Object.entries(s.features||{}).map(([k,v])=> (
            <label key={k} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!v} onChange={e=>{ const nv = { ...(s.features||{}), [k]: e.target.checked }; setS({...s, features: nv}); save({ features: nv }) }} /> {k}</label>
          ))}
        </div>
      )}

      {tab==='data' && (
        <div className="card space-y-2">
          <h3 className="text-lg font-semibold">بيانات خام</h3>
          <pre className="bg-gray-100 rounded-xl p-3 text-xs overflow-auto">{JSON.stringify(s,null,2)}</pre>
          <button className="btn btn-outline" onClick={()=> save({})} disabled={saving}>{saving? 'جارٍ الحفظ…':'حفظ'}</button>
        </div>
      )}
    </div>
  )
}
