'use client'

import { useState, useEffect, Suspense } from 'react'
import { signOut, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'

// Dynamic import for heavy chart component - improves initial load performance
const DashboardChart = dynamic(
  () => import('../../components/DashboardChart'),
  {
    loading: () => (
      <div className="animate-pulse bg-gray-200 h-64 rounded-lg flex items-center justify-center">
        <p className="text-gray-500">Loading chart...</p>
      </div>
    ),
    ssr: false // Client-side only for better performance
  }
)

// Dynamic import for heavy data table
const DataTable = dynamic(
  () => import('../../components/DataTable'),
  {
    loading: () => (
      <div className="animate-pulse bg-gray-200 h-48 rounded-lg flex items-center justify-center">
        <p className="text-gray-500">Loading table...</p>
      </div>
    ),
    ssr: false
  }
)

export default function DashboardClient({ initialData }) {
  const { data: session } = useSession()
  const router = useRouter()
  const [userData, setUserData] = useState(initialData)
  const [loading, setLoading] = useState(false)
  const [showChart, setShowChart] = useState(false)
  const [showTable, setShowTable] = useState(false)

  const handleSignOut = async () => {
    await signOut({ callbackUrl: '/' })
  }

  const fetchUserData = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/user-data')
      if (response.ok) {
        const data = await response.json()
        setUserData(data)
      }
    } catch (error) {
      console.error('Failed to fetch user data:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadChart = () => {
    setShowChart(true)
  }

  const loadTable = () => {
    setShowTable(true)
  }

  return (
    <div className="space-y-6">
      {/* Navigation */}
      <div className="flex justify-between items-center">
        <div className="flex space-x-4">
          <button
            onClick={() => router.push('/')}
            className="text-indigo-600 hover:text-indigo-500"
          >
            Home
          </button>
          <button
            onClick={() => router.push('/about')}
            className="text-indigo-600 hover:text-indigo-500"
          >
            About
          </button>
        </div>
        <button
          onClick={handleSignOut}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
        >
          Sign Out
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900">Total Projects</h3>
          <p className="text-3xl font-bold text-indigo-600">{userData.dashboardData?.totalProjects}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900">Completed Tasks</h3>
          <p className="text-3xl font-bold text-green-600">{userData.dashboardData?.completedTasks}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900">Pending Tasks</h3>
          <p className="text-3xl font-bold text-yellow-600">{userData.dashboardData?.pendingTasks}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900">Team Members</h3>
          <p className="text-3xl font-bold text-blue-600">{userData.dashboardData?.teamMembers}</p>
        </div>
      </div>

      {/* Admin Section */}
      {session?.user?.role === 'admin' && userData.adminData && (
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Admin Metrics</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-500">Total Users</p>
              <p className="text-2xl font-bold">{userData.adminData.totalUsers}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">System Health</p>
              <p className="text-2xl font-bold text-green-600">{userData.adminData.systemHealth}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">CPU Usage</p>
              <p className="text-2xl font-bold">{userData.adminData.serverMetrics?.cpu}</p>
            </div>
          </div>
        </div>
      )}

      {/* Chart Section */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-900">Performance Chart</h3>
          {!showChart && (
            <button
              onClick={loadChart}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Load Chart
            </button>
          )}
        </div>
        {showChart && (
          <Suspense fallback={<div className="animate-pulse bg-gray-200 h-64 rounded-lg" />}>
            <DashboardChart data={userData.dashboardData?.chartData} />
          </Suspense>
        )}
      </div>

      {/* Data Table Section */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
          {!showTable && (
            <button
              onClick={loadTable}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Load Activity Table
            </button>
          )}
        </div>
        {showTable && (
          <Suspense fallback={<div className="animate-pulse bg-gray-200 h-48 rounded-lg" />}>
            <DataTable data={userData.dashboardData?.recentActivity} />
          </Suspense>
        )}
      </div>

      {/* Refresh Data */}
      <div className="text-center">
        <button
          onClick={fetchUserData}
          disabled={loading}
          className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-md text-sm font-medium disabled:opacity-50"
        >
          {loading ? 'Refreshing...' : 'Refresh Data'}
        </button>
      </div>
    </div>
  )
}