import { withAuth } from 'next-auth/middleware'

export default withAuth(
  function middleware(req) {
    const { token } = req.nextauth
    const { pathname } = req.nextUrl

    // Admin-only routes
    if (pathname.startsWith('/admin')) {
      if (token?.role !== 'admin') {
        return Response.redirect(new URL('/unauthorized', req.url))
      }
    }

    // Protected dashboard routes
    if (pathname.startsWith('/dashboard')) {
      if (!token) {
        return Response.redirect(new URL('/auth/signin', req.url))
      }
    }
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl

        // Allow access to public routes
        if (pathname === '/' || pathname === '/about' || pathname.startsWith('/auth/')) {
          return true
        }

        // Require authentication for protected routes
        if (pathname.startsWith('/dashboard') || pathname.startsWith('/admin')) {
          return !!token
        }

        return true
      }
    }
  }
)

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}