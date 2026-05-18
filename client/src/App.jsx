import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'
import Dashboard from './pages/Dashboard'
import Employees from './pages/Employees'
import AddEmployee from './pages/AddEmployee'
import EditEmployee from './pages/EditEmployee'
import Analytics from './pages/Analytics'
import AIRecommendations from './pages/AIRecommendations'
import Profile from './pages/Profile'
import NotFound from './pages/NotFound'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { AuthProvider, useAuth } from './context/AuthContext'

const Protected = ({ children }) => {
  const { token } = useAuth();
  if (!token) return <Navigate to="/login" replace />;
  return children;
};

export default function App(){
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/" element={<Protected><Dashboard/></Protected>} />
        <Route path="/employees" element={<Protected><Employees/></Protected>} />
        <Route path="/employees/add" element={<Protected><AddEmployee/></Protected>} />
        <Route path="/employees/edit/:id" element={<Protected><EditEmployee/></Protected>} />
        <Route path="/analytics" element={<Protected><Analytics/></Protected>} />
        <Route path="/ai" element={<Protected><AIRecommendations/></Protected>} />
        <Route path="/profile" element={<Protected><Profile/></Protected>} />
        <Route path="*" element={<NotFound/>} />
      </Routes>
      <ToastContainer />
    </AuthProvider>
  )
}
