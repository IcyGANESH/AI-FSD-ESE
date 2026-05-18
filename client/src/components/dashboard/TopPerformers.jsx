import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import API from '../../services/api'

export default function TopPerformers(){
  const [list, setList] = useState([])
  useEffect(()=>{
    const load = async ()=>{
      try {
        const res = await API.get('/employees', { params: { limit: 5 } })
        setList(res.data.data || [])
      } catch(e) {}
    }
    load()
  },[])

  return (
    <motion.div className="glass p-4 rounded-xl" initial={{opacity:0}} animate={{opacity:1}}>
      <h3 className="mb-3">Top Performers</h3>
      <div className="space-y-2">
        {list.map(e=> (
          <motion.div key={e._id} className="flex items-center justify-between p-2 rounded-xl hover:bg-white/5" whileHover={{scale:1.02}}>
            <div>
              <div className="font-semibold">{e.name}</div>
              <div className="text-sm text-slate-400">{e.department} • {e.skills?.slice(0,3).join(', ')}</div>
            </div>
            <div className="text-lg font-bold">{e.performanceScore}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
