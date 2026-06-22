import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-8">Dashboard Overview</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <h3 className="text-sm text-gray-500 mb-2">Total Submissions</h3>
              <p className="text-3xl font-bold text-ongc-blue">42</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <h3 className="text-sm text-gray-500 mb-2">Pending Approvals</h3>
              <p className="text-3xl font-bold text-orange-500">7</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <h3 className="text-sm text-gray-500 mb-2">Completed Exports</h3>
              <p className="text-3xl font-bold text-green-600">15</p>
            </div>
          </div>

          <div className="flex gap-4">
            <Link
              to="/submission"
              className="bg-ongc-blue text-white font-semibold py-3 px-6 rounded-lg hover:bg-ongc-blue/90 transition-colors"
            >
              New Submission
            </Link>
            <Link
              to="/submissions"
              className="bg-white border border-ongc-blue text-ongc-blue font-semibold py-3 px-6 rounded-lg hover:bg-ongc-blue/5 transition-colors"
            >
              View Submissions
            </Link>
          </div>
        </main>
      </div>
    </div>
  )
}
