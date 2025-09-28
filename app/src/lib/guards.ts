import { supabase } from './supabaseClient'
import { useEffect, useState } from 'react'

export function useAuthGuard(){
  return function Guard({ children, required, role }: { children: JSX.Element; required?: boolean; role?: 'admin' }){
    const [status, setStatus] = useState<'checking'|'allowed'|'denied'>('checking')

    useEffect(()=>{
      (async()=>{
        const { data: { user } } = await supabase.auth.getUser()
        if (!required) return setStatus('allowed')
        if (!user) return setStatus('denied')
        if (role === 'admin'){
          const { data, error } = await supabase.from('profiles').select('role').eq('id', user.id).single()
          if (error || data?.role !== 'admin') return setStatus('denied')
        }
        setStatus('allowed')
      })()
    },[required, role])

    if (status==='checking') return <p>جارٍ التحقق...</p>
    if (status==='denied') { window.location.href = '/login'; return null }
    return children
  }
}
