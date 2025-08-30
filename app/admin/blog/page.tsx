'use client'

import { Suspense } from 'react'
import { motion } from 'framer-motion'
import BlogManager from '@/components/admin/BlogManager'
import AdminLoading from '@/components/admin/AdminLoading'
import { FileText, Edit, Share, TrendingUp } from 'lucide-react'

export default function BlogPage() {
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
                    <div className="p-3 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl shadow-lg">
                        <FileText className="h-8 w-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900 dark:text-slate-100 bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                            Blog Management
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
                            Create, edit, and manage your blog posts to share insights, showcase expertise, and engage with your audience through valuable content.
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
                    <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl border border-amber-200/50 dark:border-amber-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-amber-500 rounded-lg">
                                <FileText className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-amber-900 dark:text-amber-100">Content</h3>
                                <p className="text-sm text-amber-700 dark:text-amber-300">Rich blog posts</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-200/50 dark:border-blue-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-500 rounded-lg">
                                <Edit className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-blue-900 dark:text-blue-100">Editor</h3>
                                <p className="text-sm text-blue-700 dark:text-blue-300">Easy content creation</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border border-green-200/50 dark:border-green-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-green-500 rounded-lg">
                                <TrendingUp className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-green-900 dark:text-green-100">Engagement</h3>
                                <p className="text-sm text-green-700 dark:text-green-300">Audience growth</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Main Content */}
            <Suspense fallback={<AdminLoading />}>
                <BlogManager />
            </Suspense>
        </motion.div>
    )
}
