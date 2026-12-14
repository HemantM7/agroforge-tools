import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useQuery } from 'react-query'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Wrench, BookOpen, MessageSquare, Users, LogOut } from 'lucide-react'

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('tools')

  // Simulated authentication (replace with real token check)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  useEffect(() => {
    const token = localStorage.getItem('adminToken')
    setIsAuthenticated(!!token)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    toast.success('Logged out successfully')
    setIsAuthenticated(false)
  }

  const authHeaders = () => ({
    headers: { Authorization: `Bearer ${localStorage.getItem('adminToken')}` }
  })

  // API data fetching hooks
  const { data: tools } = useQuery(
    'admin-tools',
    async () => (await axios.get('/api/admin/tools', authHeaders())).data,
    { enabled: isAuthenticated && activeTab === 'tools', retry: false }
  )

  const { data: stories } = useQuery(
    'admin-stories',
    async () => (await axios.get('/api/admin/stories', authHeaders())).data,
    { enabled: isAuthenticated && activeTab === 'stories', retry: false }
  )

  const { data: testimonials } = useQuery(
    'admin-testimonials',
    async () => (await axios.get('/api/admin/testimonials', authHeaders())).data,
    { enabled: isAuthenticated && activeTab === 'testimonials', retry: false }
  )

  const { data: inquiries } = useQuery(
    'admin-inquiries',
    async () => (await axios.get('/api/admin/inquiries', authHeaders())).data,
    { enabled: isAuthenticated && activeTab === 'inquiries', retry: false }
  )

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white dark:bg-gray-800 p-10 rounded-2xl shadow-2xl max-w-sm w-full text-center"
        >
          <h2 className="text-3xl font-bold text-forest dark:text-golden mb-6">
            Admin Login
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              const username = e.target.username.value
              const password = e.target.password.value

              axios
                .post('/api/admin/login', { username, password })
                .then((res) => {
                  localStorage.setItem('adminToken', res.data.token)
                  toast.success('Login successful')
                  setIsAuthenticated(true)
                })
                .catch(() => toast.error('Invalid credentials'))
            }}
          >
            <input
              type="text"
              name="username"
              placeholder="Username"
              className="w-full mb-4 px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-forest"
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full mb-6 px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-forest"
              required
            />
            <button
              type="submit"
              className="w-full py-3 bg-forest hover:bg-forest-light text-white font-semibold rounded-lg transition"
            >
              Login
            </button>
          </form>
        </motion.div>
      </div>
    )
  }

  // Dashboard Navigation
  const tabs = [
    { id: 'tools', label: 'Tools', icon: <Wrench /> },
    { id: 'stories', label: 'Stories', icon: <BookOpen /> },
    { id: 'testimonials', label: 'Testimonials', icon: <Users /> },
    { id: 'inquiries', label: 'Inquiries', icon: <MessageSquare /> },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-forest to-forest-light text-white flex flex-col justify-between">
        <div>
          <div className="p-6 border-b border-white/20">
            <h1 className="text-2xl font-bold">Admin Panel</h1>
            <p className="text-sm text-white/80 mt-1">AgroForge Tools</p>
          </div>
          <nav className="mt-8 space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center w-full px-6 py-3 text-left font-medium transition ${
                  activeTab === tab.id
                    ? 'bg-white text-forest rounded-l-full'
                    : 'hover:bg-white/10'
                }`}
              >
                <span className="mr-3">{tab.icon}</span> {tab.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="p-6 border-t border-white/20">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm font-medium hover:opacity-80"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <motion.h2
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-forest dark:text-golden mb-8"
        >
          {tabs.find((t) => t.id === activeTab)?.label}
        </motion.h2>

        {/* Content Sections */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          {activeTab === 'tools' && (
            <TableSection
              title="Tools"
              data={tools}
              columns={['Name', 'Category', 'Price']}
            />
          )}
          {activeTab === 'stories' && (
            <TableSection
              title="Stories"
              data={stories}
              columns={['Title', 'Chapter', 'Created']}
            />
          )}
          {activeTab === 'testimonials' && (
            <TableSection
              title="Testimonials"
              data={testimonials}
              columns={['Name', 'Location', 'Rating']}
            />
          )}
          {activeTab === 'inquiries' && (
            <TableSection
              title="Inquiries"
              data={inquiries}
              columns={['Name', 'Email', 'Message']}
            />
          )}
        </div>
      </main>
    </div>
  )
}

// 🧩 Reusable Table Component
const TableSection = ({ title, data = [], columns }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="overflow-x-auto"
    >
      {data.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-300 text-center">
          No {title.toLowerCase()} available.
        </p>
      ) : (
        <table className="min-w-full text-left">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              {columns.map((col, i) => (
                <th
                  key={i}
                  className="py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr
                key={i}
                className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-100/40 dark:hover:bg-gray-700/40 transition"
              >
                {columns.map((_, j) => (
                  <td
                    key={j}
                    className="py-3 px-4 text-gray-800 dark:text-gray-200"
                  >
                    {Object.values(row)[j] || '-'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </motion.div>
  )
}

export default AdminDashboard
