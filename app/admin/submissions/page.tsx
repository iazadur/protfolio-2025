'use client'

import { Suspense } from 'react'
import { motion } from 'framer-motion'
import ContactSubmissionsManager from '@/components/admin/ContactSubmissionsManager'
import AdminLoading from '@/components/admin/AdminLoading'
import { MessageSquare, Inbox, Filter, Archive } from 'lucide-react'

export default function SubmissionsPage() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
        >
            {/* Enhanced Header */}
            <div className="mb-12">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="flex items-center space-x-4 mb-6"
                >
                    <div className="p-3 bg-gradient-to-r from-violet-500 to-purple-500 rounded-xl shadow-lg">
                        <MessageSquare className="h-8 w-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900 dark:text-slate-100 bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                            Contact Submissions
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
                            Review and manage contact form submissions from potential clients, employers, and visitors interested in your work.
                        </p>
                    </div>
                </motion.div>

                {/* Feature Highlights */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
                >
                    <div className="p-4 bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20 rounded-xl border border-violet-200/50 dark:border-violet-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-violet-500 rounded-lg">
                                <Inbox className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-violet-900 dark:text-violet-100">Inbox</h3>
                                <p className="text-sm text-violet-700 dark:text-violet-300">New submissions</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-200/50 dark:border-blue-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-500 rounded-lg">
                                <Filter className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-blue-900 dark:text-blue-100">Filter</h3>
                                <p className="text-sm text-blue-700 dark:text-blue-300">Organize messages</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border border-green-200/50 dark:border-green-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-green-500 rounded-lg">
                                <Archive className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-green-900 dark:text-green-100">Archive</h3>
                                <p className="text-sm text-green-700 dark:text-green-300">Past submissions</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Main Content */}
            <Suspense fallback={<AdminLoading />}>
                <ContactSubmissionsManager />
            </Suspense>
        </motion.div>
    )
}
