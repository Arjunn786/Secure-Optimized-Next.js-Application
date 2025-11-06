import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import GoogleProvider from 'next-auth/providers/google'
import bcrypt from 'bcryptjs'

// Mock user database - replace with actual database in production
const users = [
  {
    id: '1',
    email: 'admin@example.com',
    password: '$2a$10$rOKQNbXOA7T8v.SXkEOp/uQFjT8tE3f9.FmYQZJzGdXhV8KbRwF6.',  // 'password123'
    name: 'Admin User',
    role: 'admin'
  },
  {
    id: '2',
    email: 'user@example.com',
    password: '$2a$10$rOKQNbXOA7T8v.SXkEOp/uQFjT8tE3f9.FmYQZJzGdXhV8KbRwF6.',  // 'password123'
    name: 'Regular User',
    role: 'user'
  }
]

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        const user = users.find(u => u.email === credentials.email)
        if (!user) {
          return null
        }

        const isPasswordValid = await bcrypt.compare(credentials.password, user.password)
        if (!isPasswordValid) {
          return null
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role
        }
      }
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })
  ],
  pages: {
    signIn: '/auth/signin',
    signUp: '/auth/signup'
  },
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        token.role = user.role || 'user'
        token.preferences = user.preferences || {}
      }
      if (account?.provider === 'google') {
        token.role = 'user' // Default role for Google users
      }
      return token
    },
    async session({ session, token }) {
      session.user.role = token.role
      session.user.preferences = token.preferences
      return session
    }
  },
  session: {
    strategy: 'jwt'
  },
  secret: process.env.NEXTAUTH_SECRET
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }