import { Outlet, Link } from 'react-router-dom'

export default function AdminLayout() {
  return (
    <div className="min-h-screen grid grid-rows-[auto_1fr]">
      <header className="border-b bg-white">
        <div className="container flex items-center gap-4 py-3">
          <Link to="/dashboard" className="font-semibold">FitEase 360 — Admin</Link>
          <nav className="ml-auto flex gap-4 text-sm">
            <Link to="/admin" className="hover:underline">Overview</Link>
          </nav>
        </div>
      </header>
      <main className="container py-6">
        <Outlet />
      </main>
    </div>
  )
}
