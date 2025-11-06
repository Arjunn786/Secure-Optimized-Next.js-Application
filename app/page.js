import Link from 'next/link'
import Image from 'next/image'
import HeroComponent from '../components/HeroComponent'

// Static generation - no data fetching needed
export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-gray-900">
                SecureApp
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link 
                href="/about" 
                className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
              >
                About
              </Link>
              <Link 
                href="/dashboard" 
                className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
              >
                Dashboard
              </Link>
              <Link 
                href="/auth/signin" 
                className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Static, no fetch required */}
      <HeroComponent />

      {/* Features Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Why Choose Our Platform?
            </h2>
            <p className="mt-4 text-xl text-gray-600">
              Built with security, performance, and user experience in mind
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="text-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-md bg-indigo-500 text-white mx-auto text-2xl">
                🔒
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">Secure by Default</h3>
              <p className="mt-2 text-base text-gray-500">
                Enterprise-grade security with NextAuth.js and role-based access control
              </p>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-md bg-indigo-500 text-white mx-auto text-2xl">
                ⚡
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">Lightning Fast</h3>
              <p className="mt-2 text-base text-gray-500">
                Optimized with SSR, ISR, dynamic imports, and Edge Runtime for maximum performance
              </p>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-md bg-indigo-500 text-white mx-auto text-2xl">
                📱
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">Responsive Design</h3>
              <p className="mt-2 text-base text-gray-500">
                Fully responsive design that works perfectly on all devices and screen sizes
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-indigo-50">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            <span className="block">Ready to get started?</span>
            <span className="block text-indigo-600">Sign up for your account today.</span>
          </h2>
          <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
            <div className="inline-flex rounded-md shadow">
              <Link
                href="/auth/signin"
                className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
              >
                Get started
              </Link>
            </div>
            <div className="ml-3 inline-flex rounded-md shadow">
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-indigo-50"
              >
                Learn more
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-6">
            <Link href="/about" className="text-gray-400 hover:text-gray-300">
              About
            </Link>
            <Link href="/dashboard" className="text-gray-400 hover:text-gray-300">
              Dashboard
            </Link>
            <Link href="/auth/signin" className="text-gray-400 hover:text-gray-300">
              Sign In
            </Link>
          </div>
          <p className="mt-4 text-center text-gray-400 text-sm">
            © 2024 SecureApp. Built with Next.js and optimized for performance.
          </p>
        </div>
      </footer>
    </div>
  )
}