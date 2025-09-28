import { Outlet, useLocation } from 'react-router-dom'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function AppLayout() {
  const { pathname } = useLocation()
  const hideChrome = pathname === '/login'
  return (
    <div className="min-h-screen flex flex-col">
      {!hideChrome && <Header />}
      <main className="flex-1 container py-6">
        <Outlet />
      </main>
      {!hideChrome && <Footer />}
    </div>
  )
}
