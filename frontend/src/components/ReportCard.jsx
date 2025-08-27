import React from 'react'
import ReportForm from './ReportForm'

export default function ReportCard() {
  return (
    <div className="w-full max-w-3xl">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="p-6 border-b">
          <h1 className="text-2xl font-semibold">Submit a Report</h1>
          <p className="text-sm text-gray-500 mt-1">Upload image, record voice and share location</p>
        </div>
        <div className="p-6">
          <ReportForm />
        </div>
      </div>
    </div>
  )
}
