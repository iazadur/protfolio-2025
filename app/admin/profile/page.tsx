import { Suspense } from 'react'
import ProfileManager from '@/components/admin/ProfileManager'
import AdminLoading from '@/components/admin/AdminLoading'

export default function ProfilePage() {
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-2">
                    Profile Management
                </h1>
                <p className="text-gray-600 dark:text-slate-400">
                    Update your personal information, bio, and portfolio details.
                </p>
            </div>

            <Suspense fallback={<AdminLoading />}>
                <ProfileManager />
            </Suspense>
        </div>
    )
}
