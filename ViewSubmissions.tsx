import { useState, useEffect } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import * as XLSX from 'xlsx'

type Submission = {
  id: number
  cpf: string
  name: string
  designation: string
  location: string
  email: string
  phone: string
  trgNo: string
  trainingName: string
  vendor: string
  instructor: string
  venue: string
  dateFrom: string
  dateTo: string
  nod: number
  method: string
  totalDays: string
  remarks: string
  createdAt: string
}

export default function ViewSubmissions() {
  const [submissions, setSubmissions] = useState<Submission[]>([])

  useEffect(() => {
    const saved = localStorage.getItem('submissions')
    if (saved) {
      setSubmissions(JSON.parse(saved))
    }
  }, [])

  const exportToExcel = () => {
    const data = submissions.map(sub => ({
      CPF: sub.cpf,
      NAME: sub.name,
      Designation: sub.designation,
      Location: sub.location,
      'TRG_NO': sub.trgNo,
      'Training_Name': sub.trainingName,
      Vendor: sub.vendor,
      Instructor: sub.instructor,
      Venue: sub.venue,
      DateFrom: sub.dateFrom,
      DateTo: sub.dateTo,
      NOD: sub.nod,
      Method: sub.method,
      'Total Days': sub.totalDays,
      Remarks: sub.remarks,
      'e-mail': sub.email,
      Phone: sub.phone
    }))

    const ws = XLSX.utils.json_to_sheet(data)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'Nominations')
    XLSX.writeFile(wb, 'ONGC_Nominations.xlsx')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">View Submissions</h2>
            <button
              onClick={exportToExcel}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Export to Excel
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">CPF</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Training</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Method</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date From</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date To</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {submissions.map(sub => (
                  <tr key={sub.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{sub.cpf}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{sub.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{sub.trainingName}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{sub.method}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{sub.dateFrom}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{sub.dateTo}</td>
                  </tr>
                ))}
                {submissions.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                      No submissions found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  )
}
