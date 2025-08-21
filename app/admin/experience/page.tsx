import { Suspense } from 'react'
import ExperienceManager from '@/components/admin/ExperienceManager'
import AdminLoading from '@/components/admin/AdminLoading'

export default function ExperiencePage() {
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-2">
                    Experience Management
                </h1>
                <p className="text-gray-600 dark:text-slate-400">
                    Manage your work experience, education, and professional background.
                </p>
            </div>

            <Suspense fallback={<AdminLoading />}>
                <ExperienceManager />
            </Suspense>
        </div>
    )
}
