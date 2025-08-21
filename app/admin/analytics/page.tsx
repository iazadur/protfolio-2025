import { Suspense } from 'react'
import AnalyticsManager from '@/components/admin/AnalyticsManager'
import AdminLoading from '@/components/admin/AdminLoading'

export default function AnalyticsPage() {
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-2">
                    Analytics Dashboard
                </h1>
                <p className="text-gray-600 dark:text-slate-400">
                    View detailed analytics and insights about your portfolio performance.
                </p>
            </div>

            <Suspense fallback={<AdminLoading />}>
                <AnalyticsManager />
            </Suspense>
        </div>
    )
}
