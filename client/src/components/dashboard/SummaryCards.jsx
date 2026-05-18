import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import API from '../../services/api'

export default function SummaryCards(){
  const [stats, setStats] = useState({ total:0, avg:0 })
  useEffect(()=>{
    const load = async ()=>{
      try {
        const res = await API.get('/employees')
        const data = res.data.data || res.data
        const total = res.data.total || data.length
        const avg = (data.reduce((s,e)=>s+(e.performanceScore||0),0)/Math.max(data.length,1)).toFixed(1)
        setStats({ total, avg })
      } catch(e) {}
    }
    load()
  },[])

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <motion.div className="glass p-4 rounded-xl" whileHover={{ y: -4 }}>
        <div className="text-sm text-slate-300">Employees</div>
        <div className="text-2xl font-bold">{stats.total}</div>
      </motion.div>
      <motion.div className="glass p-4 rounded-xl" whileHover={{ y: -4 }}>
        <div className="text-sm text-slate-300">Avg Performance</div>
        <div className="text-2xl font-bold">{stats.avg}</div>
      </motion.div>
      <motion.div className="glass p-4 rounded-xl" whileHover={{ y: -4 }}>
        <div className="text-sm text-slate-300">Departments</div>
        <div className="text-2xl font-bold">4</div>
      </motion.div>
      <motion.div className="glass p-4 rounded-xl" whileHover={{ y: -4 }}>
        <div className="text-sm text-slate-300">Top Score</div>
        <div className="text-2xl font-bold">95</div>
      </motion.div>
    </div>
  )
}
