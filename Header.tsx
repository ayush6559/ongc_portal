import { useNavigate } from 'react-router-dom'

export default function Header() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn')
    navigate('/login')
  }

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-ongc-blue rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">ONGC</span>
          </div>
          <h1 className="text-xl font-bold text-gray-800">ONGC Dehradun Portal</h1>
        </div>
        <button
          onClick={handleLogout}
          className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Logout
        </button>
      </div>
    </header>
  )
}
