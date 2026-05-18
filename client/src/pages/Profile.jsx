import React from 'react'
import MainLayout from '../layouts/MainLayout'
import { useAuth } from '../context/AuthContext'

export default function Profile(){
  const { user } = useAuth()
  return (
    <MainLayout>
      <div className="glass p-4 rounded max-w-md">
        <h3>Profile</h3>
        <div className="mt-4">Name: {user?.name}</div>
        <div>Email: {user?.email}</div>
      </div>
    </MainLayout>
  )
}
