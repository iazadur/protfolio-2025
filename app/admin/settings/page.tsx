import { Suspense } from 'react'
import SettingsManager from '@/components/admin/SettingsManager'
import AdminLoading from '@/components/admin/AdminLoading'

export default function SettingsPage() {
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-2">
                    Settings
                </h1>
                <p className="text-gray-600 dark:text-slate-400">
                    Configure your portfolio settings and preferences.
                </p>
            </div>

            <Suspense fallback={<AdminLoading />}>
                <SettingsManager />
            </Suspense>
        </div>
    )
}
