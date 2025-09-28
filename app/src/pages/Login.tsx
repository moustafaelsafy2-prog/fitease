import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const signInEmail = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true); setError(null)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) return setError(error.message)
    navigate('/dashboard')
  }
  const signInGoogle = async () => {
    setLoading(true); setError(null)
    const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin + '/dashboard' } })
    setLoading(false)
    if (error) setError(error.message)
  }
  const reset = async () => {
    if(!email) return setError('أدخل بريدك أولاً')
    const { error } = await supabase.auth.resetPasswordForEmail(email,{ redirectTo: window.location.origin + '/login' })
    if (error) setError(error.message)
    else alert('تم إرسال رابط إعادة التعيين')
  }

  return (
    <div className="max-w-md mx-auto mt-16 card space-y-5">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">تسجيل الدخول</h1>
        <p className="text-sm text-gray-500">مرحبًا بك في FitEase 360</p>
      </div>
      <form onSubmit={signInEmail} className="space-y-3">
        <div>
          <label className="label">البريد الإلكتروني</label>
          <input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        </div>
        <div>
          <label className="label">كلمة المرور</label>
          <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className="btn btn-primary w-full" disabled={loading}>{loading ? '...جاري الدخول' : 'دخول بالبريد'}</button>
      </form>
      <div className="grid grid-cols-1 gap-2">
        <button className="btn btn-outline w-full" onClick={signInGoogle} disabled={loading}>دخول عبر Google</button>
        <button className="text-sm underline text-gray-600" onClick={reset}>نسيت كلمة المرور؟</button>
      </div>
    </div>
  )
}
