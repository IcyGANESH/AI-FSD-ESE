import React from 'react'
import { Link } from 'react-router-dom'

export default function EmployeeTable({ data = [], loading, onDelete }){
  if (loading) return <div className="glass p-4">Loading...</div>
  return (
    <div className="glass p-4 rounded">
      <table className="w-full table-auto">
        <thead>
          <tr className="text-slate-400 text-left">
            <th className="p-2">Name</th>
            <th className="p-2">Department</th>
            <th className="p-2">Skills</th>
            <th className="p-2">Score</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map(e=> (
            <tr key={e._id} className="border-t border-white/5">
              <td className="p-2">{e.name}<div className="text-sm text-slate-400">{e.email}</div></td>
              <td className="p-2">{e.department}</td>
              <td className="p-2">{(e.skills||[]).map(s=> (<span key={s} className="text-xs mr-1 px-2 py-1 rounded bg-white/5">{s}</span>))}</td>
              <td className="p-2">{e.performanceScore}</td>
              <td className="p-2">
                <Link to={`/employees/edit/${e._id}`} className="mr-2 text-accent">Edit</Link>
                <button onClick={()=>onDelete(e._id)} className="text-red-400">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
