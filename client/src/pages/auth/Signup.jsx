import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signup } from '../../services/authService'

export default function Signup(){
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const nav = useNavigate()
  const submit = async (e) => {
    e.preventDefault();
    await signup(form)
    nav('/login')
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={submit} className="glass p-8 rounded-xl w-full max-w-md">
        <h2 className="text-2xl font-semibold mb-4">Create account</h2>
        <input className="w-full p-3 mb-3 rounded bg-transparent border border-white/10" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <input className="w-full p-3 mb-3 rounded bg-transparent border border-white/10" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        <input type="password" className="w-full p-3 mb-3 rounded bg-transparent border border-white/10" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
        <button className="w-full py-3 bg-primary rounded mt-2">Sign up</button>
      </form>
    </div>
  )
}
