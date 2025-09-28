import { useEffect, useState } from 'react'
export default function Toast({ message }: { message: string }){
  const [show, setShow] = useState(true)
  useEffect(()=>{ const t = setTimeout(()=>setShow(false), 3000); return ()=>clearTimeout(t) },[])
  if(!show) return null
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-gray-900 text-white rounded-xl px-4 py-2 shadow-smooth text-sm">{message}</div>
    </div>
  )
}
