import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useNavigate } from 'react-router-dom'
import { onboardingSchema } from '@/lib/validators'

export default function Onboarding() {
  const [form, setForm] = useState({
    goal: 'lose', diet: 'keto', allergies: '', meals: 3, weight: 80, height: 175, activity: 'moderate'
  })
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const navigate = useNavigate()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const parsed = onboardingSchema.safeParse(form)
    if (!parsed.success) return setError('تأكد من صحة الحقول')
    setSaving(true)
    setError(null)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { setError('يجب تسجيل الدخول'); setSaving(false); return }
    const { error } = await supabase.from('profiles').upsert({ id: user.id, ...form })
    setSaving(false)
    if (error) setError(error.message)
    else navigate('/dashboard')
  }

  return (
    <form onSubmit={submit} className="max-w-2xl mx-auto card space-y-4">
      <h1 className="text-2xl font-bold">إعداد أولي</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">الهدف</label>
          <select className="input" value={form.goal} onChange={e=>setForm({...form, goal: e.target.value})}>
            <option value="lose">خسارة وزن</option>
            <option value="gain">بناء عضل</option>
            <option value="maintain">ثبات</option>
          </select>
        </div>
        <div>
          <label className="label">نوع الدايت</label>
          <select className="input" value={form.diet} onChange={e=>setForm({...form, diet: e.target.value})}>
            <option value="keto">كيتو</option>
            <option value="lowcarb">لو كارب</option>
            <option value="lowcal">منخفض السعرات</option>
          </select>
        </div>
        <div>
          <label className="label">الحساسية</label>
          <input className="input" value={form.allergies} onChange={e=>setForm({...form, allergies: e.target.value})} placeholder="مثال: مكسرات" />
        </div>
        <div>
          <label className="label">عدد الوجبات</label>
          <input className="input" type="number" min={1} max={6} value={form.meals} onChange={e=>setForm({...form, meals: Number(e.target.value)})} />
        </div>
        <div>
          <label className="label">الوزن (كجم)</label>
          <input className="input" type="number" value={form.weight} onChange={e=>setForm({...form, weight: Number(e.target.value)})} />
        </div>
        <div>
          <label className="label">الطول (سم)</label>
          <input className="input" type="number" value={form.height} onChange={e=>setForm({...form, height: Number(e.target.value)})} />
        </div>
        <div>
          <label className="label">النشاط</label>
          <select className="input" value={form.activity} onChange={e=>setForm({...form, activity: e.target.value})}>
            <option value="low">خفيف</option>
            <option value="moderate">متوسط</option>
            <option value="high">عالي</option>
          </select>
        </div>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button className="btn btn-primary" disabled={saving}>{saving ? 'جاري الحفظ...' : 'حفظ ومتابعة'}</button>
    </form>
  )
}
