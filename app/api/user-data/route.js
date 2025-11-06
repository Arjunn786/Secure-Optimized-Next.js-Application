import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../auth/[...nextauth]/route'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Mock user-specific data
    const userData = {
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
        ],
        chartData: [
          { name: 'Jan', value: 400 },
          { name: 'Feb', value: 300 },
          { name: 'Mar', value: 600 },
          { name: 'Apr', value: 800 },
          { name: 'May', value: 500 }
        ]
      }
    }

    // Role-based data filtering
    if (session.user.role === 'admin') {
      userData.adminData = {
        totalUsers: 156,
        systemHealth: 'Good',
        serverMetrics: {
          cpu: '45%',
          memory: '62%',
          disk: '38%'
        }
      }
    }

    return NextResponse.json(userData)
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}