import Link from 'next/link'
import Image from 'next/image'

// ISR - revalidate every 3600 seconds (1 hour)
export const revalidate = 3600

// Simulate fetching data for ISR
async function getAboutData() {
  // In a real app, this might fetch from a CMS or API
  await new Promise(resolve => setTimeout(resolve, 100)) // Simulate API delay
  
  return {
    title: 'About Our Secure Dashboard',
    description: 'This is a demonstration of a secure and optimized Next.js application with authentication and performance best practices.',
    features: [
      {
        id: 1,
        title: 'Secure Authentication',
        description: 'NextAuth.js with multiple providers including credentials and Google OAuth.',
        icon: '🔐'
      },
      {
        id: 2,
        title: 'Role-Based Access',
        description: 'Different access levels for admin and regular users with protected routes.',
        icon: '👥'
      },
      {
        id: 3,
        title: 'Performance Optimized',
        description: 'Dynamic imports, optimized images, and efficient rendering strategies.',
        icon: '⚡'
      },
      {
        id: 4,
        title: 'Edge Runtime',
        description: 'Fast API responses using Edge Runtime for global performance.',
        icon: '🌐'
      }
    ],
    stats: {
      users: '10,000+',
      uptime: '99.9%',
      requests: '1M+/day'
    },
    lastUpdated: new Date().toISOString()
  }
}

export default async function About() {
  const aboutData = await getAboutData()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="text-xl font-bold text-gray-900">
                SecureApp
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-gray-700 hover:text-gray-900">
                Home
              </Link>
              <Link href="/dashboard" className="text-gray-700 hover:text-gray-900">
                Dashboard
              </Link>
              <Link href="/auth/signin" className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                  <span className="block xl:inline">{aboutData.title}</span>
                </h1>
                <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  {aboutData.description}
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <Link href="/dashboard" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 md:py-4 md:text-lg md:px-10">
                      Get started
                    </Link>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <div className="h-56 w-full sm:h-72 md:h-96 lg:w-full lg:h-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center">
            <div className="text-white text-center">
              <div className="text-6xl mb-4">🚀</div>
              <p className="text-xl font-semibold">Performance Optimized</p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Features</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Built with modern technologies
            </p>
          </div>

          <div className="mt-10">
            <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
              {aboutData.features.map((feature) => (
                <div key={feature.id} className="relative">
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white text-2xl">
                    {feature.icon}
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-gray-900">{feature.title}</p>
                  <p className="mt-2 ml-16 text-base text-gray-500">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-indigo-600">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Trusted by thousands of users
            </h2>
            <p className="mt-3 text-xl text-indigo-200 sm:mt-4">
              Our platform delivers reliable and secure experiences
            </p>
          </div>
          <dl className="mt-10 text-center sm:max-w-3xl sm:mx-auto sm:grid sm:grid-cols-3 sm:gap-8">
            <div className="flex flex-col">
              <dt className="order-2 mt-2 text-lg leading-6 font-medium text-indigo-200">
                Active Users
              </dt>
              <dd className="order-1 text-5xl font-extrabold text-white">
                {aboutData.stats.users}
              </dd>
            </div>
            <div className="flex flex-col mt-10 sm:mt-0">
              <dt className="order-2 mt-2 text-lg leading-6 font-medium text-indigo-200">
                Uptime
              </dt>
              <dd className="order-1 text-5xl font-extrabold text-white">
                {aboutData.stats.uptime}
              </dd>
            </div>
            <div className="flex flex-col mt-10 sm:mt-0">
              <dt className="order-2 mt-2 text-lg leading-6 font-medium text-indigo-200">
                Daily Requests
              </dt>
              <dd className="order-1 text-5xl font-extrabold text-white">
                {aboutData.stats.requests}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-400 text-sm">
            Last updated: {new Date(aboutData.lastUpdated).toLocaleDateString()}
          </p>
          <p className="text-center text-gray-400 text-sm mt-2">
            This page uses ISR (Incremental Static Regeneration) - revalidates every hour
          </p>
        </div>
      </footer>
    </div>
  )
}