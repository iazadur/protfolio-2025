import { Suspense } from 'react'
import AdminOverview from '@/components/admin/AdminOverview'
import AdminLoading from '@/components/admin/AdminLoading'

export default function AdminPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-2">
          Dashboard Overview
        </h1>
        <p className="text-gray-600 dark:text-slate-400">
          Welcome to your portfolio management dashboard. Monitor your portfolio performance and manage your content.
        </p>
      </div>

      <Suspense fallback={<AdminLoading />}>
        <AdminOverview />
      </Suspense>
    </div>
  )
}

