import React, { useState } from 'react'
import MainLayout from '../layouts/MainLayout'
import { createEmployee } from '../services/employeeService'
import { useNavigate } from 'react-router-dom'

export default function AddEmployee(){
  const [form, setForm] = useState({ name: '', email: '', department: '', skills: '', performanceScore: 0, experience: 0 })
  const nav = useNavigate()
  const submit = async (e)=>{
    e.preventDefault()
    const payload = { ...form, skills: form.skills.split(',').map(s=>s.trim()).filter(Boolean) }
    await createEmployee(payload)
    nav('/employees')
  }

  return (
    <MainLayout>
      <form onSubmit={submit} className="glass p-6 rounded max-w-xl">
        <h3 className="mb-4">Add Employee</h3>
        <input className="w-full p-3 mb-2 bg-transparent border border-white/10 rounded" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <input className="w-full p-3 mb-2 bg-transparent border border-white/10 rounded" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        <input className="w-full p-3 mb-2 bg-transparent border border-white/10 rounded" placeholder="Department" value={form.department} onChange={e=>setForm({...form,department:e.target.value})} />
        <input className="w-full p-3 mb-2 bg-transparent border border-white/10 rounded" placeholder="Skills (comma)" value={form.skills} onChange={e=>setForm({...form,skills:e.target.value})} />
        <div className="flex gap-2">
          <input type="number" className="w-1/2 p-3 bg-transparent border border-white/10 rounded" placeholder="Score" value={form.performanceScore} onChange={e=>setForm({...form,performanceScore: Number(e.target.value)})} />
          <input type="number" className="w-1/2 p-3 bg-transparent border border-white/10 rounded" placeholder="Experience (yrs)" value={form.experience} onChange={e=>setForm({...form,experience: Number(e.target.value)})} />
        </div>
        <button className="mt-4 py-2 px-4 bg-accent rounded">Save</button>
      </form>
    </MainLayout>
  )
}
