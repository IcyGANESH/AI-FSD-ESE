import React, { useState } from 'react'
import MainLayout from '../layouts/MainLayout'
import API from '../services/api'

export default function AIRecommendations(){
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  const ask = async ()=>{
    setLoading(true)
    const res = await API.post('/ai/recommend', { promptType: 'promotion_and_training', employeeId: 'sample' })
    setResult(res.data.recommendation)
    setLoading(false)
  }

  return (
    <MainLayout>
      <div className="glass p-4 rounded">
        <h3 className="mb-3">AI Recommendations</h3>
        <button onClick={ask} className="py-2 px-4 bg-primary rounded mb-4">Generate</button>
        {loading ? <div>Thinking...</div> : <pre className="whitespace-pre-wrap">{typeof result === 'object' ? JSON.stringify(result, null, 2) : result}</pre>}
      </div>
    </MainLayout>
  )
}
