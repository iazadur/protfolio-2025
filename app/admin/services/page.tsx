import { Suspense } from 'react'
import ServicesManager from '@/components/admin/ServicesManager'
import AdminLoading from '@/components/admin/AdminLoading'

export default function ServicesPage() {
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-2">
                    Services Management
                </h1>
                <p className="text-gray-600 dark:text-slate-400">
                    Manage the services you offer to clients and potential employers.
                </p>
            </div>

            <Suspense fallback={<AdminLoading />}>
                <ServicesManager />
            </Suspense>
        </div>
    )
}
