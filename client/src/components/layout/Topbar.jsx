import React from 'react'
import { useAuth } from '../../context/AuthContext'

export default function Topbar(){
  const { user, logout } = useAuth()
  return (
    <div className="flex items-center justify-between">
      <div className="text-lg">Welcome, {user?.name || 'Admin'}</div>
      <div className="flex items-center gap-3">
        <button onClick={logout} className="py-2 px-3 bg-white/5 rounded">Logout</button>
      </div>
    </div>
  )
}
