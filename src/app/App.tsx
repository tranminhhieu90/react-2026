import { Outlet, useLocation } from 'react-router-dom'

function App() {
  const { pathname } = useLocation()
  const fullScreen = pathname === '/login' || pathname === '/register' || pathname === '/admin' || pathname.startsWith('/admin/')

  if (fullScreen) {
    return <main className="min-h-screen"><Outlet /></main>
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <Outlet />
      </div>
    </main>
  )
}

export default App
