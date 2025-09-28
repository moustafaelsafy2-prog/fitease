import { Link, NavLink, useNavigate } from 'react-router-dom'
import LangSwitcher from './LangSwitcher'
import { supabase } from '@/lib/supabaseClient'
import { useEffect, useState } from 'react'

export default function Header() {
  const navigate = useNavigate()
  const logout = async ()=>{ await supabase.auth.signOut(); navigate('/login') }
  const [logo, setLogo] = useState<string|undefined>()
  useEffect(()=>{ (async()=>{ const r = await fetch('/.netlify/functions/settings'); const s = await r.json(); setLogo(s.logo_url) })() },[])

  return (
    <header className="bg-white/80 backdrop-blur border-b sticky top-0 z-40">
      <div className="container flex items-center gap-4 py-3">
        <Link to="/dashboard" className="text-xl font-bold text-brand-700">
          {logo ? <img src={logo} alt="logo" className="h-7"/> : 'FitEase 360'}
        </Link>
        <nav className="ml-auto flex items-center gap-4 text-sm">
          <NavLink to="/dashboard" className={({isActive})=> isActive? 'font-semibold text-brand-700':'hover:underline'}>الرئيسية</NavLink>
          <NavLink to="/favorites" className={({isActive})=> isActive? 'font-semibold text-brand-700':'hover:underline'}>المفضلة</NavLink>
          <NavLink to="/pricing" className={({isActive})=> isActive? 'font-semibold text-brand-700':'hover:underline'}>الأسعار</NavLink>
          <LangSwitcher />
          <button className="btn btn-outline" onClick={logout}>تسجيل الخروج</button>
        </nav>
      </div>
    </header>
  )
}
