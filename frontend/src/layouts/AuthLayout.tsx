
import { Outlet } from 'react-router-dom'
import { BusFront } from 'lucide-react'

function AuthLayout() {
  return (
    <div
      className="relative flex min-h-screen flex-col overflow-x-hidden bg-cover bg-center bg-no-repeat md:h-screen md:min-h-0 md:overflow-hidden"
      style={{
        backgroundImage: "url('/images/login-bus.png')",
      }}
    >
      {/* Dark blue background overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-950/70 via-blue-950/35 to-black/20" />

      {/* Header */}
      <header className="relative z-10 flex items-center px-6 py-5 sm:px-10 lg:px-14">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white shadow-lg">
            <BusFront size={28} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              SmartBus AI
            </h1>
            <p className="text-xs text-blue-100 sm:text-sm">
              Vijayawada City Transit
            </p>
          </div>
        </div>
      </header>

      {/* Main Login Area */}
      <main className="relative z-10 flex flex-1 items-center justify-start px-5 py-8 sm:px-10 lg:px-16 md:py-4">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 px-4 py-4 text-center text-xs text-white/90">
        SmartBus AI · Simulated Vijayawada Transit Demo
      </footer>
    </div>
  )
}

export default AuthLayout
