import { Link } from 'react-router-dom'

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r min-h-screen">
      <nav className="p-4">
        <ul className="space-y-2">
          <li>
            <Link
              to="/dashboard"
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-ongc-blue/10 hover:text-ongc-blue transition-colors"
            >
              <span>Dashboard</span>
            </Link>
          </li>
          <li>
            <Link
              to="/submission"
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-ongc-blue/10 hover:text-ongc-blue transition-colors"
            >
              <span>New Submission</span>
            </Link>
          </li>
          <li>
            <Link
              to="/submissions"
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-ongc-blue/10 hover:text-ongc-blue transition-colors"
            >
              <span>View Submissions</span>
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  )
}
