'use client'

import { Suspense } from 'react'
import { motion } from 'framer-motion'
import AnalyticsManager from '@/components/admin/AnalyticsManager'
import AdminLoading from '@/components/admin/AdminLoading'
import { BarChart3, TrendingUp, Users, Target } from 'lucide-react'

export default function AnalyticsPage() {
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
                    <div className="p-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl shadow-lg">
                        <BarChart3 className="h-8 w-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900 dark:text-slate-100 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                            Analytics Dashboard
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
                            Track your portfolio performance, visitor insights, and engagement metrics to optimize your online presence and reach.
                        </p>
                    </div>
                </motion.div>

                {/* Feature Highlights */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
                >
                    <div className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-xl border border-emerald-200/50 dark:border-emerald-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-emerald-500 rounded-lg">
                                <BarChart3 className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-emerald-900 dark:text-emerald-100">Analytics</h3>
                                <p className="text-sm text-emerald-700 dark:text-emerald-300">Data insights</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-200/50 dark:border-blue-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-500 rounded-lg">
                                <TrendingUp className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-blue-900 dark:text-blue-100">Growth</h3>
                                <p className="text-sm text-blue-700 dark:text-blue-300">Performance trends</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200/50 dark:border-purple-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-purple-500 rounded-lg">
                                <Users className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-purple-900 dark:text-purple-100">Audience</h3>
                                <p className="text-sm text-purple-700 dark:text-purple-300">Visitor insights</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-xl border border-orange-200/50 dark:border-orange-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-orange-500 rounded-lg">
                                <Target className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-orange-900 dark:text-orange-100">Goals</h3>
                                <p className="text-sm text-orange-700 dark:text-orange-300">Track objectives</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Main Content */}
            <Suspense fallback={<AdminLoading />}>
                <AnalyticsManager />
            </Suspense>
        </motion.div>
    )
}
