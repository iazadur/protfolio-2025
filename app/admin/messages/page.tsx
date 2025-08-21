import { Suspense } from 'react'
import MessagesManager from '@/components/admin/MessagesManager'
import AdminLoading from '@/components/admin/AdminLoading'

export default function MessagesPage() {
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-2">
                    Messages Management
                </h1>
                <p className="text-gray-600 dark:text-slate-400">
                    View and manage contact messages from your portfolio visitors.
                </p>
            </div>

            <Suspense fallback={<AdminLoading />}>
                <MessagesManager />
            </Suspense>
        </div>
    )
}
