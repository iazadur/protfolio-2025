'use client'

import { SessionProvider } from 'next-auth/react'
import AdminSidebar from '@/components/admin/AdminSidebar'
import AdminTopBar from '@/components/admin/AdminTopBar'

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <SessionProvider>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-100/30 dark:from-slate-900 dark:via-slate-800/50 dark:to-slate-900">
                <AdminTopBar />
                <div className="flex">
                    <AdminSidebar />
                    <main className="flex-1 ml-64 pt-16 min-h-screen">
                        <div className="p-6 lg:p-8 max-w-7xl mx-auto">
                            {children}
                        </div>
                    </main>
                </div>
            </div>
        </SessionProvider>
    )
}
