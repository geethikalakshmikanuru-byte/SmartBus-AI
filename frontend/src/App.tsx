
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'

import AuthLayout from './layouts/AuthLayout'
import MainLayout from './layouts/MainLayout'
import Register from './pages/Register'
import Login from './pages/Login'
import Home from './pages/Home'
import NextBuses from './pages/NextBuses'
import BusDetails from './pages/BusDetails'
import BusTracking from './pages/BusTracking'
import AIAssistant from './pages/AIAssistant'
import Settings from './pages/Settings'
import NearbyMechanics from './pages/NearbyMechanics'
import NearbyPetrolBunks from './pages/NearbyPetrolBunks'

function ProtectedRoute() {
  const location = useLocation()
  const token = localStorage.getItem('smartbus-token')

  if (!token) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    )
  }

  return <Outlet />
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public authentication pages */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
        {/* Protected application pages */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/next-buses" element={<NextBuses />} />
            <Route path="/bus/:busId" element={<BusDetails />} />
            <Route path="/tracking" element={<BusTracking />} />
            <Route path="/tracking/:busId" element={<BusTracking />} />
            <Route path="/ai" element={<AIAssistant />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/mechanics" element={<NearbyMechanics />} />
            <Route path="/petrol-bunks" element={<NearbyPetrolBunks />} />
          </Route>
        </Route>

        {/* Redirect unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
