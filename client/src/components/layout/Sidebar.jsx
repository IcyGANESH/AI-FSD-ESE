import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Users, BarChart, Cpu, MessageSquare, User } from 'lucide-react'

const items = [
  { to: '/', label: 'Dashboard', icon: Home },
  { to: '/employees', label: 'Employees', icon: Users },
  { to: '/analytics', label: 'Analytics', icon: BarChart },
  { to: '/ai', label: 'AI', icon: Cpu },
  { to: '/profile', label: 'Profile', icon: User }
]

export default function Sidebar(){
  const loc = useLocation()
  return (
    <aside className="w-64 p-6 glass min-h-screen">
      <div className="mb-8">
        <h3 className="text-xl font-bold">AI Employee Analytics</h3>
      </div>
      <nav className="space-y-2">
        {items.map(i=>{
          const Icon = i.icon
          const active = loc.pathname === i.to
          return (
            <Link key={i.to} to={i.to} className={`flex items-center gap-3 p-2 rounded ${active? 'bg-white/5':'hover:bg-white/3'}`}>
              <Icon size={18} />
              <span>{i.label}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
