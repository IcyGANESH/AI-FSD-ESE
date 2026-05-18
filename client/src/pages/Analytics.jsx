import React from 'react'
import MainLayout from '../layouts/MainLayout'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

const sample = [
  { name: 'Engineering', value: 40 },
  { name: 'Design', value: 20 },
  { name: 'Sales', value: 25 },
  { name: 'HR', value: 15 }
]

export default function Analytics(){
  return (
    <MainLayout>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="glass p-4 rounded">
          <h3>Department Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={sample} dataKey="value" nameKey="name" outerRadius={80}>
                {sample.map((entry, index) => <Cell key={index} fill={["#7c3aed", "#06b6d4", "#f97316", "#ef4444"][index]} />)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="glass p-4 rounded">
          <h3>Performance Trends</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={[{name:'Jan',score:78},{name:'Feb',score:82},{name:'Mar',score:86}]}> 
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="score" fill="#7c3aed" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </MainLayout>
  )
}
