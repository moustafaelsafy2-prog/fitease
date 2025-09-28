import { useEffect, useState } from 'react'

export default function Footer(){
  const [disc, setDisc] = useState('')
  useEffect(()=>{ (async()=>{
    const r = await fetch('/.netlify/functions/settings'); const s = await r.json(); setDisc(s?.copy?.disclaimer || 'هذه المعلومات لا تغني عن استشارة الطبيب.')
  })() },[])
  return (
    <footer className="border-t bg-gray-50">
      <div className="container py-6 text-sm text-gray-500">
        <p>© {new Date().getFullYear()} FitEase 360 — {disc}</p>
      </div>
    </footer>
  )
}
