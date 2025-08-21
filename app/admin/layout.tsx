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
            <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
                <AdminTopBar />
                <div className="flex">
                    <AdminSidebar />
                    <main className="flex-1 ml-64 pt-16">
                        <div className="p-6">
                            {children}
                        </div>
                    </main>
                </div>
            </div>
        </SessionProvider>
    )
}
