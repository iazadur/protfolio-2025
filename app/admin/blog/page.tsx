import { Suspense } from 'react'
import BlogManager from '@/components/admin/BlogManager'
import AdminLoading from '@/components/admin/AdminLoading'

export default function BlogPage() {
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-2">
                    Blog Management
                </h1>
                <p className="text-gray-600 dark:text-slate-400">
                    Create, edit, and manage your blog posts and articles.
                </p>
            </div>

            <Suspense fallback={<AdminLoading />}>
                <BlogManager />
            </Suspense>
        </div>
    )
}
