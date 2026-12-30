import { Route, Routes } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import DashboardLayout from './layouts/DashboardLayout'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import VerifyClaim from './pages/VerifyClaim'
import VerificationResult from './pages/VerificationResult'
import VerificationHistory from './pages/VerificationHistory'
import Profile from './pages/Profile'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      {/* 1. Public Landing Page */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={< Home/>} />
      </Route>

      {/* 2 & 3. Auth Pages (standalone clean layout matching mockup) */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* 4–8. User Dashboard Pages */}
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/verify" element={<VerifyClaim />} />
        <Route path="/verification/:id" element={<VerificationResult />} />
        <Route path="/history" element={<VerificationHistory />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

      {/* 9. 404 Not Found */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
