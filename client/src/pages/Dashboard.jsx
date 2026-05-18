import React from 'react'
import MainLayout from '../layouts/MainLayout'
import SummaryCards from '../components/dashboard/SummaryCards'
import TopPerformers from '../components/dashboard/TopPerformers'

export default function Dashboard(){
  return (
    <MainLayout>
      <div className="space-y-6">
        <SummaryCards />
        <TopPerformers />
      </div>
    </MainLayout>
  )
}
