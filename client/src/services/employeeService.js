import API from './api'

export const listEmployees = (params) => API.get('/employees', { params })
export const getEmployee = (id) => API.get(`/employees/${id}`)
export const createEmployee = (payload) => API.post('/employees', payload)
export const updateEmployee = (id, payload) => API.put(`/employees/${id}`, payload)
export const deleteEmployee = (id) => API.delete(`/employees/${id}`)
export const searchEmployees = (q) => API.get(`/employees/search`, { params: { q } })
