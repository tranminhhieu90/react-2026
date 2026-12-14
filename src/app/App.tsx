import { Outlet } from 'react-router-dom'

function App() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-2xl">
        <Outlet />
      </div>
    </main>
  )
}

export default App
