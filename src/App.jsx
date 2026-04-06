import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './components/LandingPage'
import LoginPage from './components/LoginPage'
import Dashboard from './components/Dashboard'
import ProfilePage from './components/ProfilePage'
import AdminPanel from './components/AdminPanel'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/admin/review_exam/user/:userId/:courseId" element={<AdminPanel />} />
        <Route path="/admin/review_exam/:id" element={<AdminPanel />} />
      </Routes>
    </Router>
  )
}

export default App
