import { NextResponse } from 'next/server'
import { withAuth } from 'next-auth/middleware'

export default withAuth(
    function middleware(req) {
        // Add any additional middleware logic here
        return NextResponse.next()
    },
    {
        callbacks: {
            authorized: ({ token }) => !!token, // Only allow authenticated users
        },
        pages: {
            signIn: '/admin/login',
        },
    }
)

// Specify the paths that should be protected by authentication
export const config = {
    matcher: ['/admin/:path*'],
}
