import { useEffect } from 'react'
import { Route, Routes, Navigate, useLocation } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import AdminLayout from './layouts/AdminLayout'
import Login from './pages/Login'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import Favorites from './pages/Favorites'
import Admin from './pages/Admin'
import Pricing from './pages/Pricing'
import { useAuthGuard } from './lib/guards'

export default function Router() {
  const location = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [location.pathname])

  const Authed = useAuthGuard()

  return (
    <Routes>
      <Route element={<AppLayout />}> 
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/onboarding" element={<Authed required={true}><Onboarding /></Authed>} />
        <Route path="/dashboard" element={<Authed required={true}><Dashboard /></Authed>} />
        <Route path="/favorites" element={<Authed required={true}><Favorites /></Authed>} />
        <Route path="/pricing" element={<Pricing />} />
      </Route>
      <Route element={<AdminLayout />}> 
        <Route path="/admin" element={<Authed required={true} role="admin"><Admin /></Authed>} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
