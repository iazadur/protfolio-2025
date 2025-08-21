import { Suspense } from 'react'
import SkillsManager from '@/components/admin/SkillsManager'
import AdminLoading from '@/components/admin/AdminLoading'

export default function SkillsPage() {
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-2">
                    Skills Management
                </h1>
                <p className="text-gray-600 dark:text-slate-400">
                    Manage your technical skills, programming languages, and competencies.
                </p>
            </div>

            <Suspense fallback={<AdminLoading />}>
                <SkillsManager />
            </Suspense>
        </div>
    )
}
