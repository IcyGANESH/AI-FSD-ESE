import React, { useEffect, useState, useCallback } from 'react'
import MainLayout from '../layouts/MainLayout'
import { listEmployees, deleteEmployee } from '../services/employeeService'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import EmployeeTable from '../components/employees/EmployeeTable'

export default function Employees(){
  const [data, setData] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)

  const load = useCallback(async ()=>{
    setLoading(true)
    const res = await listEmployees({ page })
    setData(res.data.data || [])
    setTotal(res.data.total || 0)
    setLoading(false)
  },[page])

  useEffect(()=>{ load() },[load])

  const handleDelete = async (id)=>{
    if (!confirm('Delete employee?')) return
    await deleteEmployee(id)
    toast.success('Deleted')
    load()
  }

  return (
    <MainLayout>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Employees</h2>
        <Link to="/employees/add" className="py-2 px-3 bg-accent rounded">Add Employee</Link>
      </div>
      <EmployeeTable data={data} loading={loading} onDelete={handleDelete} />
    </MainLayout>
  )
}
