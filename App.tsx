import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import SubmissionForm from './pages/SubmissionForm'
import ViewSubmissions from './pages/ViewSubmissions'

function App() {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={isLoggedIn ? <Navigate to="/dashboard" /> : <Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/submission" element={isLoggedIn ? <SubmissionForm /> : <Navigate to="/login" />} />
        <Route path="/submissions" element={isLoggedIn ? <ViewSubmissions /> : <Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
