'use client'

import { Suspense } from 'react'
import { motion } from 'framer-motion'
import MessagesManager from '@/components/admin/MessagesManager'
import AdminLoading from '@/components/admin/AdminLoading'
import { MessageSquare, Inbox, Reply, Archive } from 'lucide-react'

export default function MessagesPage() {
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
                    <div className="p-3 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl shadow-lg">
                        <MessageSquare className="h-8 w-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900 dark:text-slate-100 bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                            Messages Management
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
                            Manage and respond to contact form submissions, client inquiries, and professional messages to maintain excellent communication.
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
                    <div className="p-4 bg-gradient-to-r from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20 rounded-xl border border-pink-200/50 dark:border-pink-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-pink-500 rounded-lg">
                                <Inbox className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-pink-900 dark:text-pink-100">Inbox</h3>
                                <p className="text-sm text-pink-700 dark:text-pink-300">Organized messages</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-200/50 dark:border-blue-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-500 rounded-lg">
                                <Reply className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-blue-900 dark:text-blue-100">Responses</h3>
                                <p className="text-sm text-blue-700 dark:text-blue-300">Quick replies</p>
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
                                <p className="text-sm text-green-700 dark:text-green-300">Message history</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Main Content */}
            <Suspense fallback={<AdminLoading />}>
                <MessagesManager />
            </Suspense>
        </motion.div>
    )
}
