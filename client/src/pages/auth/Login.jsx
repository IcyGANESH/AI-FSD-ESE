import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { login } from '../../services/authService'
import { useAuth } from '../../context/AuthContext'

export default function Login(){
  const [form, setForm] = useState({ email: '', password: '' })
  const { setToken, setUser } = useAuth()
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    const res = await login(form)
    setToken(res.data.token)
    setUser(res.data.user)
    nav('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={submit} className="glass p-8 rounded-xl w-full max-w-md">
        <h2 className="text-2xl font-semibold mb-4">Welcome back</h2>
        <input className="w-full p-3 mb-3 rounded bg-transparent border border-white/10" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        <input type="password" className="w-full p-3 mb-3 rounded bg-transparent border border-white/10" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
        <button className="w-full py-3 bg-primary rounded mt-2">Sign in</button>
        <p className="mt-4 text-sm">Don't have an account? <Link to="/signup" className="text-accent">Create one</Link></p>
      </form>
    </div>
  )
}
