import { Inter } from 'next/font/google'
import './globals.css'
import AuthProvider from './providers/AuthProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Secure Dashboard App',
  description: 'A secure and optimized Next.js application with authentication',
  keywords: 'nextjs, authentication, dashboard, secure, optimized',
  authors: [{ name: 'Your Name' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}