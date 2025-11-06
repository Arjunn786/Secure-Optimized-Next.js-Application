import { getServerSession } from 'next-auth'
import { authOptions } from '../api/auth/[...nextauth]/route'
import { redirect } from 'next/navigation'
import DashboardClient from './DashboardClient'

// This ensures SSR for the dashboard
export default async function Dashboard() {
  const session = await getServerSession(authOptions)
  
  if (!session) {
    redirect('/auth/signin')
  }

  // Check role-based access
  if (session.user.role !== 'admin' && session.user.role !== 'user') {
    redirect('/unauthorized')
  }

  // Fetch initial data server-side
  const initialData = {
    user: session.user,
    dashboardData: {
      totalProjects: 12,
      completedTasks: 48,
      pendingTasks: 7,
      teamMembers: 5,
      recentActivity: [
        { id: 1, action: 'Created new project', timestamp: '2024-01-15T10:30:00Z' },
        { id: 2, action: 'Completed task review', timestamp: '2024-01-15T09:15:00Z' },
        { id: 3, action: 'Updated user profile', timestamp: '2024-01-14T16:45:00Z' }
      ]
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="border-4 border-dashed border-gray-200 rounded-lg p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">
              Welcome to Dashboard, {session.user.name || session.user.email}
            </h1>
            
            {session.user.role === 'admin' && (
              <div className="mb-6 p-4 bg-blue-100 border border-blue-400 rounded">
                <p className="text-blue-700 font-semibold">
                  Admin Access: You have full system privileges
                </p>
              </div>
            )}

            <DashboardClient initialData={initialData} />
          </div>
        </div>
      </div>
    </div>
  )
}