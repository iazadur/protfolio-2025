'use client'

export default function AdminLoading() {
    return (
        <div className="flex items-center justify-center h-64">
            <div className="text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600 dark:text-slate-400 text-lg">Loading...</p>
            </div>
        </div>
    )
}
