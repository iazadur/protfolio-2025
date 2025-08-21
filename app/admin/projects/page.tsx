import { Suspense } from 'react'
import ProjectsManager from '@/components/admin/ProjectsManager'
import AdminLoading from '@/components/admin/AdminLoading'

export default function ProjectsPage() {
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-2">
                    Projects Management
                </h1>
                <p className="text-gray-600 dark:text-slate-400">
                    Create, edit, and manage your portfolio projects.
                </p>
            </div>

            <Suspense fallback={<AdminLoading />}>
                <ProjectsManager />
            </Suspense>
        </div>
    )
}
