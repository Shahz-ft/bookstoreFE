import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const AdminSidebar = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/admin-dashboard',
      icon: '📊'
    },
    {
      name: 'Books',
      path: '/admin-books',
      icon: '📚'
    },
    {
      name: 'Users',
      path: '/admin-users',
      icon: '👥'
    }
  ]

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('existingUser')
    toast.success('Logged out successfully')
    navigate('/')
  }

  return (
    <aside className="fixed top-0 left-0 w-64 h-screen bg-[#171717] text-white flex flex-col justify-between shadow-xl z-50 overflow-y-auto">

      {/* Sidebar Brand */}
      <div>
        <div className="px-6 py-7 border-b border-gray-700">
          <h1 className="text-2xl font-bold text-white">
            BookStore<span className="text-yellow-400">.</span>
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Admin Panel
          </p>
        </div>

        {/* Navigation */}
        <nav className="px-4 py-8 space-y-3">

          <p className="text-xs uppercase tracking-widest text-gray-500 px-3 mb-5">
            Main Menu
          </p>

          {menuItems.map((item) => {
            const isActive = location.pathname === item.path

            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200
                  ${
                    isActive
                      ? 'bg-yellow-400 text-black font-semibold shadow-lg'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-yellow-400'
                  }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span>{item.name}</span>

                {isActive && (
                  <span className="ml-auto text-lg">›</span>
                )}
              </Link>
            )
          })}

        </nav>
      </div>

      {/* Sidebar Bottom */}
      <div className="p-4 border-t border-gray-700">

        <div className="flex items-center gap-3 px-3 py-4 mb-3">
          <div className="w-11 h-11 rounded-full bg-yellow-400 text-black flex items-center justify-center font-bold text-lg">
            A
          </div>

          <div>
            <h3 className="text-sm font-semibold">
              BookStore Admin
            </h3>
            <p className="text-xs text-gray-400">
              Administrator
            </p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-red-500/10 hover:text-red-400 transition"
        >
          <span className="text-lg">↪</span>
          <span>Logout</span>
        </button>

      </div>

    </aside>
  )
}

export default AdminSidebar