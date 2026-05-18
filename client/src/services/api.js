import axios from 'axios'
import { toast } from 'react-toastify'

const API = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' })

API.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

API.interceptors.response.use(res => res, err => {
  const msg = err?.response?.data?.message || err.message || 'API Error'
  toast.error(msg)
  return Promise.reject(err)
})

export default API
